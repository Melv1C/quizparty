import { randomUUID } from 'node:crypto';

import { stopGame } from '@/features/game/engine/ending';
import { joinGame } from '@/features/game/engine/join';
import { play, type PlayMessage } from '@/features/game/engine/play';
import { clientMessageSchema, type ClientMessage } from '@/features/game/lib/messages';

import { Allowance, JOINS, UNKNOWN_CODES } from './allowance';
import { Connections } from './connections';
import { COUNTED_GAMES, type Deck } from './deck';
import { drawBelow } from './draw';
import { randomLook } from './random-look';
import { reportOn, type QuestionReport } from './reports/issue';
import { knows, moveOnAndShow, show, type Connection, type Room, type Screen } from './room';
import { Rooms } from './rooms';

type OnReport = (report: QuestionReport, address: string) => void;

type EnterMessage = Extract<ClientMessage, { type: 'enter' }>;

type JoinMessage = Extract<ClientMessage, { type: 'join' }>;

const parseJson = (text: string) => {
  try {
    const parsed: unknown = JSON.parse(text);

    return parsed;
  } catch {
    return null;
  }
};

export class Hub {
  readonly #rooms: Rooms;
  readonly #roomOf = new Map<string, Room>();
  readonly #connections = new Connections(connection => {
    this.leave(connection.id);

    connection.close();
  });
  readonly #joins = new Allowance(JOINS);
  readonly #unknownCodes = new Allowance(UNKNOWN_CODES);
  readonly #countedGames = new Allowance(COUNTED_GAMES);
  readonly #onReport: OnReport;
  readonly #deck: Deck;

  public constructor(onReport: OnReport, deck: Deck, codes?: string[]) {
    this.#onReport = onReport;
    this.#deck = deck;
    this.#rooms = new Rooms(codes);
  }

  public open(connection: Connection) {
    this.#connections.add(connection);
  }

  public receive(connection: Connection, text: string) {
    // WARNING: a refused, silent or flooding connection can still speak while it closes
    if (!this.#connections.has(connection)) {
      return;
    }

    if (!this.#connections.hear(connection)) {
      return;
    }

    const { data: message } = clientMessageSchema.safeParse(parseJson(text));
    const room = this.#roomOf.get(connection.id);

    if (message === undefined) {
      return;
    }

    if (message.type === 'ping') {
      connection.send({ type: 'pong' });

      return;
    }

    if (message.type === 'host' || message.type === 'create' || message.type === 'enter') {
      if (room !== undefined) {
        return;
      }

      if (message.type === 'host') {
        this.#host(connection, message.secret);
      } else if (message.type === 'create') {
        this.#create(connection);
      } else {
        this.#enter(connection, message);
      }
    } else if (room !== undefined) {
      if (message.type === 'join') {
        this.#join(room, connection, message);
      } else if (message.type === 'place') {
        Hub.#place(room, connection, message.isRemote);
      } else if (message.type === 'stop' && room.screens.get(connection.id)?.role === 'tv') {
        room.game = stopGame(room.game);

        moveOnAndShow(room);
      } else {
        this.#play(room, connection, message);
      }
    }
  }

  public leave(connectionId: string) {
    this.#connections.delete(connectionId);

    const room = this.#roomOf.get(connectionId);

    if (room === undefined) {
      return;
    }

    this.#roomOf.delete(connectionId);

    room.screens.delete(connectionId);

    if (room.screens.size === 0) {
      this.#rooms.removeLater(room);
    }

    moveOnAndShow(room);
  }

  #host(connection: Connection, secret: string | null) {
    const tv: Screen = { ...connection, role: 'tv' };

    if (secret !== null) {
      const known = this.#rooms.ofTv(secret);

      if (known === undefined) {
        connection.send({ type: 'unknown-game' });

        return;
      }

      this.#connect(known, tv);

      show(known, tv);

      return;
    }

    const room = this.#open(connection, { hasTv: true });

    if (room === null) {
      return;
    }

    this.#connect(room, tv);

    show(room, tv);
  }

  #create(connection: Connection) {
    const room = this.#open(connection, { hasTv: false });

    if (room === null) {
      return;
    }

    this.#connect(room, { ...connection, role: 'phone', secret: null, isRemote: true });

    connection.send({ type: 'created', code: room.game.code });
  }

  #open({ address, send }: Connection, options: { hasTv: boolean }) {
    const opened = this.#rooms.open({ address, ...options });

    if (typeof opened === 'string') {
      send({ type: 'turned-away', reason: opened });

      return null;
    }

    return opened;
  }

  #enter(connection: Connection, { code, secret, isRemote }: EnterMessage) {
    const { address, send } = connection;
    const room = this.#rooms.withCode(code);
    const isKnown = room !== undefined && knows(room.game, secret);

    // WARNING: the same answer for a right code and a wrong one, or it would tell which codes have a game
    if (!isKnown && this.#unknownCodes.isSpent(address)) {
      send({ type: 'turned-away', reason: 'too-many-codes' });

      return;
    }

    if (room === undefined) {
      this.#unknownCodes.spend(address);

      send({ type: 'unknown-game' });

      return;
    }

    this.#connect(room, {
      ...connection,
      role: 'phone',
      secret: isKnown ? secret : null,
      isRemote,
    });

    if (isKnown) {
      moveOnAndShow(room);
    } else {
      send({ type: 'name-needed', refusal: null, hasTv: room.game.hasTv });
    }
  }

  #join(room: Room, connection: Connection, { name, look, isRemote }: JoinMessage) {
    const phone = room.screens.get(connection.id);

    if (phone?.role !== 'phone' || phone.secret !== null) {
      return;
    }

    const secret = randomUUID();

    const joined = this.#joins.isSpent(connection.address)
      ? 'too-many-joins'
      : joinGame(room.game, {
          secret,
          name,
          look: { ...randomLook(), ...look },
          now: Date.now(),
        });

    if (typeof joined === 'string') {
      connection.send({ type: 'name-needed', refusal: joined, hasTv: room.game.hasTv });

      return;
    }

    this.#joins.spend(connection.address);

    phone.secret = secret;
    phone.isRemote = isRemote;

    room.game = joined;

    moveOnAndShow(room);
  }

  static #place(room: Room, connection: Connection, isRemote: boolean) {
    const phone = room.screens.get(connection.id);

    if (phone?.role !== 'phone') {
      return;
    }

    phone.isRemote = isRemote;

    show(room, phone);
  }

  #play(room: Room, connection: Connection, message: PlayMessage) {
    const phone = room.screens.get(connection.id);

    if (phone?.role !== 'phone' || phone.secret === null) {
      return;
    }

    const { game } = room;

    room.game = play(game, {
      secret: phone.secret,
      message,
      now: Date.now(),
      count: this.#deck.count,
      draw: (length, settings) =>
        this.#deck.draw(length, settings, this.#countedGames.spend(phone.address)),
      drawWorld: worlds => worlds[drawBelow(worlds.length, 'world')] ?? game.world,
    });

    if (room.game === game) {
      return;
    }

    if (message.type === 'report' && game.round !== null) {
      this.#onReport(reportOn(game.round, phone.secret, message.reason), phone.address);
    }

    moveOnAndShow(room);
  }

  #connect(room: Room, screen: Screen) {
    clearTimeout(room.removal);

    room.screens.set(screen.id, screen);

    this.#roomOf.set(screen.id, room);
  }
}
