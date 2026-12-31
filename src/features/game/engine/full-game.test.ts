import { describe, expect, it } from 'vite-plus/test';

import { answer, send, start, waitForSteps } from '@/features/game/engine/test/game';
import { lobbyWith } from '@/features/game/engine/test/lobby';

import type { Game } from './game';
import type { Question } from './question';
import { playerView, tvView } from './views';

const NAMES = ['Léa', 'Tom', 'Zoé'];

const QUESTIONS: Question[] = ['Question 1', 'Question 2', 'Question 3'].map(text => ({
  type: 'choice',
  text,
  choices: ['Gand', 'Liège', 'Bruxelles', 'Namur'],
  rightAnswer: 2,
  theme: 'Géographie',
  explanation: 'Bruxelles compte 19 communes.',
}));

const answerAtOnce = (game: Game, choices: number[]) => {
  let answered = game;

  for (const [index, choice] of choices.entries()) {
    answered = answer(answered, [NAMES[index] ?? '', choice], game.round?.beganAt);
  }

  return answered;
};

const progressOf = (game: Game) => {
  const { round } = tvView(game, 0);

  return [round?.position, round?.total];
};

describe('a full game', () => {
  it('tells how far it is, skipped questions included, and starts again at 1', () => {
    const first = start(lobbyWith(NAMES), QUESTIONS);
    const ranking = waitForSteps(first, 4);
    const second = waitForSteps(ranking);
    const third = send(second, { type: 'skip', now: 1e9 });
    const again = start(waitForSteps(third, 4), QUESTIONS.slice(1));

    expect([first, ranking, second, third, again].map(game => progressOf(game))).toStrictEqual([
      [1, 3],
      [1, 3],
      [2, 3],
      [3, 3],
      [1, 2],
    ]);
  });

  it('plays a whole game, up to the podium', () => {
    let game = start(lobbyWith(NAMES), QUESTIONS);
    const seen: unknown[] = [];

    for (const choices of [
      [2, 2, 0],
      [0, 2, 0],
      [0, 0, 2],
    ]) {
      const { round: question } = tvView(game, 0);
      const revealed = waitForSteps(answerAtOnce(game, choices), 3);
      const ranked = waitForSteps(revealed);
      const { round, players } = tvView(ranked, 0);

      seen.push({
        text: question?.text,
        isLast: question?.isLast,
        steps: [question, tvView(revealed, 0).round, round].map(view => view?.step),
        ranking: players.map(({ points, place, move, placeBefore }) => [
          points,
          place,
          move,
          placeBefore,
        ]),
      });

      game = waitForSteps(ranked);
    }

    expect(seen).toStrictEqual([
      {
        text: 'Question 1',
        isLast: false,
        steps: ['question', 'reveal', 'ranking'],
        ranking: [
          [150, 1, 0, 1],
          [150, 1, 0, 1],
          [0, 3, 0, 1],
        ],
      },
      {
        text: 'Question 2',
        isLast: false,
        steps: ['question', 'reveal', 'ranking'],
        ranking: [
          [150, 2, -1, 1],
          [300, 1, 0, 1],
          [0, 3, 0, 3],
        ],
      },
      {
        text: 'Question 3',
        isLast: true,
        steps: ['question', 'reveal', 'podium'],
        ranking: [
          [150, 3, -1, 2],
          [300, 1, 0, 1],
          [300, 1, 2, 3],
        ],
      },
    ]);

    expect(waitForSteps(game)).toBe(game);
    expect(playerView(game, 'Zoé', 0)).toMatchObject({ place: 1, gain: 300 });
    expect(playerView(game, 'Léa', 0)).toMatchObject({ place: 3, captain: { canStart: true } });
  });
});
