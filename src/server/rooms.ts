import { randomUUID } from 'node:crypto';

import { newGame } from '@/features/game/engine/game';
import { allCodes } from '@/features/game/lib/code';
import { MAX_GAMES } from '@/features/game/lib/socket/fair-share';

import { drawBelow } from './draw';
import type { Room } from './room';

const EMPTY_GAME_LIFETIME = 60 * 60 * 1000;

/** The live games, no more than its fair share for each address. */
export class Rooms {
  readonly #rooms = new Map<string, Room>();
  readonly #codes: string[];

  public constructor(codes = allCodes()) {
    this.#codes = codes;
  }

  /** A new game for this address, or why it cannot have one. */
  public open({ address, hasTv }: { address: string; hasTv: boolean }) {
    const held = [...this.#rooms.values()].filter(room => room.address === address);

    if (held.length >= MAX_GAMES) {
      return 'too-many-games';
    }

    const free = this.#codes.filter(code => !this.#rooms.has(code));
    const code = free.length > 0 ? free[drawBelow(free.length, 'code')] : undefined;

    if (code === undefined) {
      return 'no-code-left';
    }

    const room: Room = { game: newGame(code, randomUUID(), hasTv), address, screens: new Map() };

    this.#rooms.set(code, room);

    return room;
  }

  public withCode(code: string) {
    return this.#rooms.get(code);
  }

  public ofTv(secret: string) {
    return [...this.#rooms.values()].find(({ game }) => game.tvSecret === secret);
  }

  /** Free the code of an empty game in an hour, unless someone comes back. */
  public removeLater(room: Room) {
    room.removal = setTimeout(() => {
      this.#rooms.delete(room.game.code);
    }, EMPTY_GAME_LIFETIME).unref();
  }
}
