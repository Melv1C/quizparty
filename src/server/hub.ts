import { randomInt, randomUUID } from 'node:crypto';

import { stopGame } from '@/features/game/engine/ending';
import { newGame } from '@/features/game/engine/game';
import { joinGame } from '@/features/game/engine/join';
import { play, type PlayMessage } from '@/features/game/engine/play';
import type { Question } from '@/features/game/engine/question';
import { allCodes } from '@/features/game/lib/code';
import { MAX_SCREEN_SILENCE } from '@/features/game/lib/heartbeat';
import { clientMessageSchema, type ClientMessage } from '@/features/game/lib/messages';

import { drawQuestions } from './deck';
import { QUESTIONS } from './questions';
import { randomLook } from './random-look';
import { reportOn, type QuestionReport } from './reports/issue';
import { moveOnAndShow, show, type Connection, type Room, type Screen } from './room';

const EMPTY_GAME_LIFETIME = 60 * 60 * 1000;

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

/** The live games, and the screens connected to each one. */
export class Hub {
  readonly #rooms = new Map<string, Room>();
  readonly #roomOf = new Map<string, Room>();
  readonly #silences = new Map<string, NodeJS.Timeout>();
  readonly #onReport: (report: QuestionReport) => void;
  #deck: Question[] = [];

  public constructor(onReport: (report: QuestionReport) => void) {
    this.#onReport = onReport;
  }

  public receive(connection: Connection, text: string) {
    this.#closeWhenSilent(connection);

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
        Hub.#join(room, connection, message);
      } else if (message.type === 'place') {
        Hub.#place(room, connection, message.isRemote);
      } else if (message.type === 'stop' && room.screens.get(connection.id)?.role === 'tv') {
        Hub.#stop(room);
      } else {
        this.#play(room, connection, message);
      }
    }
  }

  public leave(connectionId: string) {
    clearTimeout(this.#silences.get(connectionId));

    this.#silences.delete(connectionId);

    const room = this.#roomOf.get(connectionId);

    if (room === undefined) {
      return;
    }

    this.#roomOf.delete(connectionId);

    room.screens.delete(connectionId);

    if (room.screens.size === 0) {
      room.removal = setTimeout(() => {
        this.#rooms.delete(room.game.code);
      }, EMPTY_GAME_LIFETIME).unref();
    }

    moveOnAndShow(room);
  }

  #closeWhenSilent(connection: Connection) {
    clearTimeout(this.#silences.get(connection.id));

    const silence = setTimeout(() => {
      this.leave(connection.id);

      connection.close();
    }, MAX_SCREEN_SILENCE).unref();

    this.#silences.set(connection.id, silence);
  }

  #host(connection: Connection, secret: string | null) {
    const tv: Screen = { ...connection, role: 'tv' };

    if (secret !== null) {
      const known = [...this.#rooms.values()].find(({ game }) => game.tvSecret === secret);

      if (known === undefined) {
        connection.send({ type: 'unknown-game' });

        return;
      }

      this.#connect(known, tv);

      show(known, tv);

      return;
    }

    const room = this.#open({ hasTv: true });

    if (room === null) {
      return;
    }

    this.#connect(room, tv);

    show(room, tv);
  }

  #create(connection: Connection) {
    const room = this.#open({ hasTv: false });

    if (room === null) {
      return;
    }

    this.#connect(room, { ...connection, role: 'phone', secret: null, isRemote: true });

    connection.send({ type: 'created', code: room.game.code });
  }

  #open({ hasTv }: { hasTv: boolean }) {
    const code = this.#pickFreeCode();

    if (code === undefined) {
      return null;
    }

    const room: Room = { game: newGame(code, randomUUID(), hasTv), screens: new Map() };

    this.#rooms.set(code, room);

    return room;
  }

  #enter(connection: Connection, { code, secret, isRemote }: EnterMessage) {
    const room = this.#rooms.get(code);

    if (room === undefined) {
      connection.send({ type: 'unknown-game' });

      return;
    }

    const { players, kicked, hasTv } = room.game;

    const isKnown =
      players.some(player => player.secret === secret) || kicked.some(other => other === secret);

    this.#connect(room, {
      ...connection,
      role: 'phone',
      secret: isKnown ? secret : null,
      isRemote,
    });

    if (isKnown) {
      moveOnAndShow(room);
    } else {
      connection.send({ type: 'name-needed', refusal: null, hasTv });
    }
  }

  static #join(room: Room, connection: Connection, { name, look, isRemote }: JoinMessage) {
    const phone = room.screens.get(connection.id);

    if (phone?.role !== 'phone' || phone.secret !== null) {
      return;
    }

    const secret = randomUUID();
    const joined = joinGame(room.game, { secret, name, look: { ...randomLook(), ...look } });

    if (typeof joined === 'string') {
      connection.send({ type: 'name-needed', refusal: joined, hasTv: room.game.hasTv });

      return;
    }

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

  static #stop(room: Room) {
    room.game = stopGame(room.game);

    moveOnAndShow(room);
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
      draw: count => this.#draw(count),
      drawWorld: worlds => worlds[randomInt(worlds.length)] ?? game.world,
    });

    if (room.game === game) {
      return;
    }

    if (message.type === 'report' && game.round !== null) {
      this.#onReport(reportOn(game.round, phone.secret, message.reason));
    }

    moveOnAndShow(room);
  }

  #draw(count: number) {
    const { drawn, deck } = drawQuestions(this.#deck, QUESTIONS, count);

    this.#deck = deck;

    return drawn;
  }

  #connect(room: Room, screen: Screen) {
    clearTimeout(room.removal);

    room.screens.set(screen.id, screen);

    this.#roomOf.set(screen.id, room);
  }

  #pickFreeCode() {
    const free = allCodes().filter(code => !this.#rooms.has(code));

    return free.length > 0 ? free[randomInt(free.length)] : undefined;
  }
}
