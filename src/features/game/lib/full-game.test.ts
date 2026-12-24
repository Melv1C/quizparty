import { describe, expect, it } from 'vite-plus/test';

import { newGame, type Game, type Question } from './engine';
import { answerQuestion, moveOn, startGame } from './round';
import { playerView, tvView } from './views';

const NAMES = ['Léa', 'Tom', 'Zoé'];

const QUESTIONS: Question[] = ['Question 1', 'Question 2', 'Question 3'].map(text => ({
  type: 'choice',
  text,
  choices: ['Gand', 'Liège', 'Bruxelles', 'Namur'],
  rightAnswer: 2,
  theme: 'Géographie',
  funFact: 'Bruxelles compte 19 communes.',
}));

const newStartedGame = () => {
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

  return startGame(game, { secret: 'Léa', questions: QUESTIONS, now: 0 });
};

const endOf = (game: Game) => game.round?.endsAt ?? 0;

const waitForNextStep = (game: Game) =>
  moveOn(game, { now: endOf(game), connected: new Set<string>() });

const answerAtOnce = (game: Game, choices: number[]) => {
  let answered = game;

  for (const [index, choice] of choices.entries()) {
    const secret = NAMES[index] ?? '';

    answered = answerQuestion(answered, { secret, answer: choice, now: endOf(game) - 20_000 });
  }

  return answered;
};

describe('a full game', () => {
  it('plays a whole game by itself, up to the podium', () => {
    let game = newStartedGame();
    const seen: unknown[] = [];

    for (const choices of [
      [2, 2, 0],
      [0, 2, 0],
      [0, 0, 2],
    ]) {
      const { round: question } = tvView(game, 0);
      const revealed = waitForNextStep(waitForNextStep(answerAtOnce(game, choices)));
      const ranked = waitForNextStep(revealed);
      const { round, players } = tvView(ranked, 0);

      seen.push({
        text: question?.text,
        isLast: question?.isLast,
        steps: [question, tvView(revealed, 0).round, round].map(view => view?.step),
        ranking: players.map(({ points, place, move }) => [points, place, move]),
      });

      game = waitForNextStep(ranked);
    }

    expect(seen).toStrictEqual([
      {
        text: 'Question 1',
        isLast: false,
        steps: ['question', 'reveal', 'ranking'],
        ranking: [
          [150, 1, 0],
          [150, 1, 0],
          [0, 3, 0],
        ],
      },
      {
        text: 'Question 2',
        isLast: false,
        steps: ['question', 'reveal', 'ranking'],
        ranking: [
          [150, 2, -1],
          [300, 1, 0],
          [0, 3, 0],
        ],
      },
      {
        text: 'Question 3',
        isLast: true,
        steps: ['question', 'reveal', 'podium'],
        ranking: [
          [150, 3, -1],
          [300, 1, 0],
          [300, 1, 2],
        ],
      },
    ]);

    expect(waitForNextStep(game)).toBe(game);
    expect(playerView(game, 'Zoé', 0)).toMatchObject({ place: 1, gain: 300 });
    expect(playerView(game, 'Léa', 0)).toMatchObject({ place: 3, canStart: true });
  });
});
