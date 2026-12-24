import { describe, expect, it } from 'vite-plus/test';

import { newGame, type Game, type Question } from './engine';
import { answerQuestion, moveOn, startGame } from './round';
import { playerView, tvView } from './views';

const NAMES = ['Léa', 'Tom', 'Zoé', 'Max', 'Eva'];

const STEPS: Question = {
  type: 'number',
  text: 'Combien de marches ?',
  rightAnswer: 226,
  unit: 'marches',
  theme: 'Géographie',
  funFact: 'Le lion pèse 28 tonnes.',
};

const start = ({ count = 2, rightAnswer = 226 } = {}) => {
  const game: Game = {
    ...newGame('4821', 'tv'),
    captain: 'Léa',
    players: NAMES.map(name => ({
      secret: name,
      name,
      look: { colour: 'red', hat: 'crown', face: 'happy' },
      points: 0,
      leftAt: null,
    })),
  };

  const questions = Array.from({ length: count }, () => ({ ...STEPS, rightAnswer }));

  return startGame(game, { secret: 'Léa', questions, now: 0 });
};

const answerAll = (game: Game, answers: (number | null)[]) => {
  let answered = game;

  for (const [index, answer] of answers.entries()) {
    if (answer !== null) {
      answered = answerQuestion(answered, { secret: NAMES[index] ?? '', answer, now: 0 });
    }
  }

  return answered;
};

const waitForNextStep = (game: Game) =>
  moveOn(game, { now: game.round?.endsAt ?? 0, connected: new Set<string>() });

const gainsAfter = (game: Game, answers: (number | null)[]) => {
  const revealed = waitForNextStep(waitForNextStep(answerAll(game, answers)));

  return tvView(revealed, 0).players.map(({ gain }) => gain);
};

describe('a closest-number question', () => {
  it('pays 100, 60 and 30 points to the three closest, above or below', () => {
    expect(gainsAfter(start(), [500, 220, 200, 230, 0])).toStrictEqual([0, 60, 30, 100, 0]);
  });

  it('pays 50 more for the exact number', () => {
    expect(gainsAfter(start(), [226, 225, 300, 400, 500])).toStrictEqual([150, 60, 30, 0, 0]);
  });

  it('gives the same rank and points at the same distance', () => {
    expect(gainsAfter(start(), [216, 236, 246, 300, 400])).toStrictEqual([100, 100, 30, 0, 0]);
    expect(gainsAfter(start(), [226, 216, 236, 246, 0])).toStrictEqual([150, 60, 60, 0, 0]);

    expect(gainsAfter(start({ rightAnswer: 0.2 }), [0.1, 0.3, 5, 6, 7])).toStrictEqual([
      100, 100, 30, 0, 0,
    ]);
  });

  it('gives nothing without an answer, and does not count it in the ranks', () => {
    expect(gainsAfter(start(), [null, -5, null, null, null])).toStrictEqual([0, 100, 0, 0, 0]);
    expect(gainsAfter(start(), [])).toStrictEqual([0, 0, 0, 0, 0]);
  });

  it('counts double when it is the last one', () => {
    expect(gainsAfter(start({ count: 1 }), [226, 225])).toStrictEqual([300, 120, 0, 0, 0]);
  });

  it('lasts 30 seconds, and the last answer counts, whenever it came', () => {
    const asked = answerAll(start(), [226, 200]);
    const changed = answerQuestion(asked, { secret: 'Tom', answer: 226, now: 29_999 });

    expect(tvView(asked, 0).round?.timeLeft).toBe(30_000);
    expect(moveOn(changed, { now: 29_999, connected: new Set(NAMES) })).toBe(changed);
    expect(answerQuestion(changed, { secret: 'Tom', answer: 1, now: 30_000 })).toBe(changed);
    expect(gainsAfter(changed, [])).toStrictEqual([150, 150, 0, 0, 0]);
  });

  it('keeps the answers secret until the players run, and the right one until the reveal', () => {
    const asked = answerAll(start(), [200.5]);
    const running = waitForNextStep(asked);

    expect(tvView(asked, 0).players[0]).toMatchObject({ hasAnswered: true, answer: null });

    expect(tvView(running, 0)).toMatchObject({
      players: [{ answer: 200.5 }, { answer: null }, {}, {}, {}],
      round: { step: 'run', type: 'number', unit: 'marches', rightAnswer: null, funFact: null },
    });

    expect(playerView(asked, 'Léa', 0)).toMatchObject({ answer: 200.5 });
    expect(playerView(asked, 'Tom', 0)).toMatchObject({ answer: null });
    expect(tvView(waitForNextStep(running), 0).round).toMatchObject({ rightAnswer: 226 });
  });
});
