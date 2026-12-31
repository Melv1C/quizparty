import { randomUUID } from 'node:crypto';

import { vi } from 'vite-plus/test';

import type { Question } from '@/features/game/engine/question';
import type { ServerMessage } from '@/features/game/lib/messages';
import { PING_INTERVAL } from '@/features/game/lib/socket/heartbeat';

import { openDeck, type DeckQuestion } from './deck';
import { Hub } from './hub';
import type { QuestionReport } from './reports/issue';

const CHOICES = Array.from(
  { length: 25 },
  (_, index) =>
    ({
      type: 'choice',
      text: `Choix ${index + 1} ?`,
      choices: ['Vrai', 'Faux'],
      rightAnswer: 0,
      theme: 'Géographie',
      explanation: 'Une explication.',
    }) satisfies Question,
);

const withLevel = (question: Question) =>
  ({ ...question, difficulty: 'medium' }) satisfies DeckQuestion;

const deckOf = (questions: Question[]) =>
  openDeck({ file: undefined, questions: questions.map(question => withLevel(question)) });

const HOME = '192.0.2.1';

const openScreenOn = (hub: Hub, pinging: Map<string, () => void>, address: string) => {
  const id = randomUUID();
  const shown: ServerMessage[] = [];
  const close = vi.fn<() => void>();

  const connection = {
    id,
    address,
    close,
    send: (message: ServerMessage) => {
      shown.push(message);
    },
  };

  hub.open(connection);

  const send = (message: unknown) => {
    hub.receive(connection, JSON.stringify(message));
  };

  pinging.set(id, () => {
    send({ type: 'ping' });
  });

  return {
    send,
    close: () => {
      pinging.delete(id);

      hub.leave(id);
    },
    goSilent: () => {
      pinging.delete(id);
    },
    isClosed: () => close.mock.calls.length > 0,
    shows: () => shown.findLast(({ type }) => type !== 'pong'),
  };
};

/** A hub, with screens to open on it, and the `reports` it passed on. Its games draw from `questions`, through `deck`, enough of them for any length, and take their code from `codes`. `wait` lets the time pass while the open screens ping. */
export const startHub = (questions: Question[] = CHOICES, codes?: string[]) => {
  const reports: QuestionReport[] = [];

  const deck = deckOf(questions);

  const onReport = (report: QuestionReport) => {
    reports.push(report);
  };

  const hub = new Hub(onReport, deck, codes);

  const pinging = new Map<string, () => void>();
  const openScreen = (address = HOME) => openScreenOn(hub, pinging, address);

  const openTv = (secret: string | null = null) => {
    const tv = openScreen();

    tv.send({ type: 'host', secret });

    const view = tv.shows();

    if (view?.type !== 'tv') {
      throw new TypeError('The TV got no game');
    }

    return { ...tv, code: view.code, secret: view.secret };
  };

  const createGame = () => {
    const creator = openScreen();

    creator.send({ type: 'create' });

    const view = creator.shows();

    if (view?.type !== 'created') {
      throw new TypeError('The player got no game');
    }

    return { ...creator, code: view.code };
  };

  const openPhone = (code: string, secret: string | null = null) => {
    const phone = openScreen();

    phone.send({ type: 'enter', code, secret });

    return phone;
  };

  const openRemote = (code: string, secret: string | null = null) => {
    const remote = openScreen();

    remote.send({ type: 'enter', code, secret, isRemote: true });

    return remote;
  };

  const wait = (time: number) => {
    for (let left = time; left > 0; left -= PING_INTERVAL) {
      vi.advanceTimersByTime(Math.min(left, PING_INTERVAL));

      for (const ping of pinging.values()) {
        ping();
      }
    }
  };

  return { openScreen, openTv, createGame, openPhone, openRemote, wait, reports, deck };
};

export const secretOn = (view: ServerMessage | undefined) =>
  view?.type === 'player' ? view.secret : null;

export const roundOn = (view: ServerMessage | undefined) =>
  view?.type === 'tv' || view?.type === 'player' ? view.round : null;

/** How long the step on this TV still lasts, in milliseconds. */
export const timeLeftOn = (view: ServerMessage | undefined) =>
  view?.type === 'tv' ? (view.round?.timeLeft ?? 0) : 0;

export const playerOn = (view: ServerMessage | undefined, name: string) => {
  const player = view?.type === 'tv' ? view.players.find(other => other.name === name) : undefined;

  if (player === undefined) {
    throw new TypeError(`${name} is not on the TV`);
  }

  return player;
};
