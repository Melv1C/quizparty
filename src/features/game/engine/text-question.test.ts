import { describe, expect, it } from 'vite-plus/test';

import { answer, send, start, waitForSteps } from '@/features/game/engine/test/game';
import { lobbyWith } from '@/features/game/engine/test/lobby';

import type { Game } from './game';
import type { Question } from './question';
import { playerView, tvView } from './views';

const NAMES = ['Léa', 'Tom', 'Zoé', 'Max'];

const CITY: Question = {
  type: 'text',
  text: 'Quelle ville surnomme-t-on « la Grosse Pomme » ?',
  rightAnswer: 'New York',
  variants: ['NYC'],
  theme: 'Géographie',
  explanation: 'Un journaliste sportif a popularisé ce surnom dans les années 1920.',
};

const ask = (count = 2) =>
  start(
    lobbyWith(NAMES),
    Array.from({ length: count }, () => CITY),
  );

const reveal = (game: Game) => waitForSteps(game, 3);

const revealTimeOf = (game: Game) => {
  const falling = waitForSteps(game, 2);

  return tvView(waitForSteps(falling), falling.round?.endsAt ?? 0).round?.timeLeft;
};

const accept = (game: Game, text: string, secret = 'Léa') =>
  send(game, { type: 'accept', answer: text, secret });

const scoresOf = (game: Game) => tvView(game, 0).players.map(({ gain, points }) => [gain, points]);

const refusedOn = (game: Game, secret: string) =>
  playerView(game, secret, 0).captain?.refusedAnswers ?? [];

const answeredByAll = (count?: number) => {
  let game = answer(ask(count), ['Léa', 'new-york']);

  game = answer(game, ['Tom', 'Manhattan']);

  game = answer(game, ['Zoé', ' MANHATTAN !'], 15_000);

  return answer(game, ['Max', 'Boston']);
};

describe('a free-text question', () => {
  it('lasts 30 seconds, with a bonus for the time of the answer', () => {
    const answered = answer(ask(), ['Tom', 'nyc'], 15_000);

    expect(tvView(answered, 0).round?.timeLeft).toBe(30_000);
    expect(answer(answered, ['Léa', 'nyc'], 30_000)).toBe(answered);

    expect(scoresOf(reveal(answered))).toStrictEqual([
      [0, 0],
      [125, 125],
      [0, 0],
      [0, 0],
    ]);
  });

  it('refuses an answer of another type', () => {
    const game = ask();

    expect(answer(game, ['Tom', 0])).toBe(game);
  });

  it('keeps the answers secret until the signs go up', () => {
    const asked = answeredByAll();
    const running = waitForSteps(asked);

    expect(tvView(asked, 0).players.map(player => player.answer)).toStrictEqual(
      NAMES.map(() => null),
    );

    expect(tvView(running, 0)).toMatchObject({
      players: [{ answer: 'new-york' }, { answer: 'Manhattan' }, {}, { answer: 'Boston' }],
      round: { type: 'text', rightAnswer: null },
    });
  });

  it('lists the refused answers on the phone of the captain, during the reveal only', () => {
    const falling = waitForSteps(answeredByAll(), 2);
    const revealed = waitForSteps(falling);

    expect(refusedOn(falling, 'Léa')).toStrictEqual([]);
    expect(refusedOn(revealed, 'Léa')).toStrictEqual(['Manhattan', 'Boston']);
    expect(refusedOn(revealed, 'Tom')).toStrictEqual([]);
    expect(refusedOn(waitForSteps(revealed), 'Léa')).toStrictEqual([]);
  });

  it('pays an accepted answer like a matched one, with the identical ones', () => {
    const [revealed, last] = [reveal(answeredByAll()), reveal(answeredByAll(1))];
    const accepted = accept(revealed, 'Manhattan');

    expect(scoresOf(accepted)).toStrictEqual([
      [150, 150],
      [150, 150],
      [125, 125],
      [0, 0],
    ]);

    expect(refusedOn(accepted, 'Léa')).toStrictEqual(['Boston']);
    expect(accept(accepted, 'Manhattan')).toBe(accepted);

    expect(scoresOf(accept(last, 'Manhattan'))[1]).toStrictEqual([300, 300]);
  });

  it('lets only the captain accept, only a refused answer, and only during the reveal', () => {
    const falling = waitForSteps(answeredByAll(), 2);
    const revealed = waitForSteps(falling);
    const ranking = waitForSteps(revealed);

    expect(accept(revealed, 'Manhattan', 'Tom')).toBe(revealed);
    expect(accept(revealed, 'Chicago')).toBe(revealed);
    expect(accept(falling, 'Manhattan')).toBe(falling);
    expect(accept(ranking, 'Manhattan')).toBe(ranking);
  });

  it('gives the captain more time when an answer was refused', () => {
    const allRight = answer(ask(), ['Tom', 'NYC']);

    expect(revealTimeOf(answeredByAll())).toBe(13_000);
    expect(revealTimeOf(allRight)).toBe(10_000);
  });
});
