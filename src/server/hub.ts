import { randomInt, randomUUID } from 'node:crypto';

import { joinGame, newGame, playerView, tvView, type Game } from '@/features/game/lib/engine';
import { clientMessageSchema, type ServerMessage } from '@/features/game/lib/messages';

const EMPTY_GAME_LIFETIME = 60 * 60 * 1000;

interface Connection {
  id: string;
  send: (message: ServerMessage) => void;
}

type Screen = Connection & ({ role: 'tv' } | { role: 'phone'; secret: string | null });

interface Room {
  game: Game;
  screens: Map<string, Screen>;
  removal?: NodeJS.Timeout;
}

const parseJson = (text: string) => {
  try {
    const parsed: unknown = JSON.parse(text);

    return parsed;
  } catch {
    return null;
  }
};

const show = (room: Room, screen: Screen) => {
  if (screen.role === 'tv') {
    screen.send(tvView(room.game));
  } else if (screen.secret !== null) {
    screen.send(playerView(room.game, screen.secret));
  }
};

/** The live games, and the screens connected to each one. */
export class Hub {
  readonly #rooms = new Map<string, Room>();
  readonly #roomOf = new Map<string, Room>();

  public receive(connection: Connection, text: string) {
    const { data: message } = clientMessageSchema.safeParse(parseJson(text));
    const room = this.#roomOf.get(connection.id);

    if (message?.type === 'join') {
      if (room !== undefined) {
        Hub.#join(room, connection, message.name);
      }
    } else if (message !== undefined && room === undefined) {
      if (message.type === 'host') {
        this.#host(connection);
      } else {
        this.#enter(connection, message);
      }
    }
  }

  public leave(connectionId: string) {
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
  }

  #host(connection: Connection) {
    const code = this.#pickFreeCode();

    if (code === undefined) {
      return;
    }

    const room: Room = { game: newGame(code), screens: new Map() };
    const tv: Screen = { ...connection, role: 'tv' };

    this.#rooms.set(code, room);

    this.#connect(room, tv);

    show(room, tv);
  }

  #enter(connection: Connection, { code, secret }: { code: string; secret: string | null }) {
    const room = this.#rooms.get(code);

    if (room === undefined) {
      connection.send({ type: 'unknown-game' });

      return;
    }

    const isPlayer = room.game.players.some(player => player.secret === secret);

    this.#connect(room, { ...connection, role: 'phone', secret: isPlayer ? secret : null });

    connection.send(playerView(room.game, secret ?? ''));
  }

  static #join(room: Room, connection: Connection, name: string) {
    const phone = room.screens.get(connection.id);

    if (phone?.role !== 'phone' || phone.secret !== null) {
      return;
    }

    const secret = randomUUID();
    const joined = joinGame(room.game, { secret, name });

    if (typeof joined === 'string') {
      connection.send({ type: 'name-needed', refusal: joined });

      return;
    }

    phone.secret = secret;

    room.game = joined;

    for (const screen of room.screens.values()) {
      show(room, screen);
    }
  }

  #connect(room: Room, screen: Screen) {
    clearTimeout(room.removal);

    room.screens.set(screen.id, screen);

    this.#roomOf.set(screen.id, room);
  }

  #pickFreeCode() {
    const codes = Array.from({ length: 10_000 }, (_, i) => String(i).padStart(4, '0'));
    const free = codes.filter(code => !this.#rooms.has(code));

    return free.length > 0 ? free[randomInt(free.length)] : undefined;
  }
}
