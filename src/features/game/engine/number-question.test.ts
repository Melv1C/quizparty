import { describe, expect, it } from 'vite-plus/test';

import type { Game } from './game';
import type { Question } from './question';
import { moveOn } from './round';
import { answer, start, waitForSteps } from './test-game';
import { lobbyWith } from './test-lobby';
import { playerView, tvView } from './views';

const NAMES = ['Léa', 'Tom', 'Zoé', 'Max', 'Eva'];

const STEPS: Question = {
  type: 'number',
  text: 'Combien de marches ?',
  rightAnswer: 226,
  margin: 50,
  unit: 'marches',
  theme: 'Géographie',
  funFact: 'Le lion pèse 28 tonnes.',
};

const ask = ({ count = 2, rightAnswer = 226 } = {}) =>
  start(
    lobbyWith(NAMES),
    Array.from({ length: count }, () => ({ ...STEPS, rightAnswer })),
  );

const answerAll = (game: Game, answers: (number | null)[]) => {
  let answered = game;

  for (const [index, value] of answers.entries()) {
    if (value !== null) {
      answered = answer(answered, [NAMES[index] ?? '', value]);
    }
  }

  return answered;
};

const gainsAfter = (game: Game, answers: (number | null)[]) => {
  const revealed = waitForSteps(answerAll(game, answers), 2);

  return tvView(revealed, 0).players.map(({ gain }) => gain);
};

describe('a closest-number question', () => {
  it('pays up to 100 points for being close, above or below, and 50 more to the closest', () => {
    expect(gainsAfter(ask(), [231, 211, 266, 176, 500])).toStrictEqual([140, 70, 20, 0, 0]);
  });

  it('pays the most for the exact number', () => {
    expect(gainsAfter(ask(), [226, 225, 300, 400, 500])).toStrictEqual([150, 98, 0, 0, 0]);
  });

  it('pays only the closest when everyone is far', () => {
    expect(gainsAfter(ask(), [1000, 2000, 3000, 4000, 5000])).toStrictEqual([50, 0, 0, 0, 0]);
  });

  it('gives the same points at the same distance', () => {
    expect(gainsAfter(ask(), [216, 236, 246, 300, 400])).toStrictEqual([130, 130, 60, 0, 0]);

    expect(gainsAfter(ask({ rightAnswer: 0.2 }), [0.1, 0.3, 5, 60, 70])).toStrictEqual([
      150, 150, 90, 0, 0,
    ]);
  });

  it('gives nothing without an answer, and does not count it in the ranks', () => {
    expect(gainsAfter(ask(), [null, -5, null, null, null])).toStrictEqual([0, 50, 0, 0, 0]);
    expect(gainsAfter(ask(), [])).toStrictEqual([0, 0, 0, 0, 0]);
  });

  it('counts double when it is the last one', () => {
    expect(gainsAfter(ask({ count: 1 }), [226, 225])).toStrictEqual([300, 196, 0, 0, 0]);
  });

  it('lasts 30 seconds, and the first answer counts, whenever it came', () => {
    const asked = answerAll(ask(), [226]);
    const answered = answer(asked, ['Tom', 226], 29_999);

    expect(tvView(asked, 0).round?.timeLeft).toBe(30_000);
    expect(moveOn(answered, { now: 29_999, connected: new Set(NAMES) })).toBe(answered);
    expect(answer(answered, ['Tom', 1], 29_999)).toBe(answered);
    expect(answer(answered, ['Zoé', 226], 30_000)).toBe(answered);
    expect(gainsAfter(answered, [])).toStrictEqual([150, 150, 0, 0, 0]);
  });

  it('keeps the answers secret until the players run, and the right one until the reveal', () => {
    const asked = answerAll(ask(), [200.5]);
    const running = waitForSteps(asked);

    expect(tvView(asked, 0).players[0]).toMatchObject({ hasAnswered: true, answer: null });

    expect(tvView(running, 0)).toMatchObject({
      players: [{ answer: 200.5 }, { answer: null }, {}, {}, {}],
      round: { step: 'run', type: 'number', unit: 'marches', rightAnswer: null, funFact: null },
    });

    expect(playerView(asked, 'Léa', 0)).toMatchObject({ answer: 200.5 });
    expect(playerView(asked, 'Tom', 0)).toMatchObject({ answer: null });
    expect(tvView(waitForSteps(running), 0).round).toMatchObject({ rightAnswer: 226 });
  });
});
