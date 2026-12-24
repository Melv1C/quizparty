import { randomInt, randomUUID } from 'node:crypto';

import {
  acceptAnswer,
  kickPlayer,
  pauseGame,
  resumeGame,
  skipStep,
} from '@/features/game/lib/captain';
import { joinGame, newGame, type Game, type Question } from '@/features/game/lib/engine';
import type { Length } from '@/features/game/lib/length';
import { clientMessageSchema, type ClientMessage } from '@/features/game/lib/messages';
import { answerQuestion, canStart, startGame } from '@/features/game/lib/round';
import { changeLook } from '@/features/game/lib/wardrobe';

import { drawQuestions } from './deck';
import { QUESTIONS } from './questions';
import { randomLook } from './random-look';
import { moveOnAndShow, show, type Connection, type Room, type Screen } from './room';

const EMPTY_GAME_LIFETIME = 60 * 60 * 1000;

// WARNING: screens ping every 2 seconds (connection.ts): keep this well above
const MAX_SILENCE = 10_000;

type JoinMessage = Extract<ClientMessage, { type: 'join' }>;

type PlayMessage = Exclude<ClientMessage, { type: 'host' | 'enter' | 'join' | 'ping' }>;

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
  #deck: Question[] = [];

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

    if (message.type === 'host' || message.type === 'enter') {
      if (room !== undefined) {
        return;
      }

      if (message.type === 'host') {
        this.#host(connection, message.secret);
      } else {
        this.#enter(connection, message);
      }
    } else if (room !== undefined) {
      if (message.type === 'join') {
        Hub.#join(room, connection, message);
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
    }, MAX_SILENCE).unref();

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

    const code = this.#pickFreeCode();

    if (code === undefined) {
      return;
    }

    const room: Room = { game: newGame(code, randomUUID()), screens: new Map() };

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

    const { players, kicked } = room.game;

    const isKnown =
      players.some(player => player.secret === secret) || kicked.some(other => other === secret);

    this.#connect(room, { ...connection, role: 'phone', secret: isKnown ? secret : null });

    if (isKnown) {
      moveOnAndShow(room);
    } else {
      connection.send({ type: 'name-needed', refusal: null });
    }
  }

  static #join(room: Room, connection: Connection, { name, look }: JoinMessage) {
    const phone = room.screens.get(connection.id);

    if (phone?.role !== 'phone' || phone.secret !== null) {
      return;
    }

    const secret = randomUUID();
    const joined = joinGame(room.game, { secret, name, look: { ...randomLook(), ...look } });

    if (typeof joined === 'string') {
      connection.send({ type: 'name-needed', refusal: joined });

      return;
    }

    phone.secret = secret;

    room.game = joined;

    moveOnAndShow(room);
  }

  #play(room: Room, connection: Connection, message: PlayMessage) {
    const phone = room.screens.get(connection.id);

    if (phone?.role !== 'phone' || phone.secret === null) {
      return;
    }

    const { game } = room;
    const { secret } = phone;

    room.game = this.#update(game, { secret, message, now: Date.now() });

    if (room.game !== game) {
      moveOnAndShow(room);
    }
  }

  #update(
    game: Game,
    { secret, message, now }: { secret: string; message: PlayMessage; now: number },
  ) {
    if (message.type === 'start') {
      return this.#start(game, { secret, length: message.length, now });
    }

    if (message.type === 'look') {
      return changeLook(game, { secret, change: message.change });
    }

    if (message.type === 'answer') {
      return answerQuestion(game, { secret, answer: message.answer, now });
    }

    if (message.type === 'accept') {
      return acceptAnswer(game, { secret, answer: message.answer });
    }

    if (message.type === 'kick') {
      return kickPlayer(game, { secret, name: message.name });
    }

    return { pause: pauseGame, resume: resumeGame, skip: skipStep }[message.type](game, {
      secret,
      now,
    });
  }

  #start(game: Game, { secret, length, now }: { secret: string; length: Length; now: number }) {
    if (!canStart(game, secret)) {
      return game;
    }

    const { drawn, deck } = drawQuestions(this.#deck, QUESTIONS, length);

    this.#deck = deck;

    return startGame(game, { secret, questions: drawn, now });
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
