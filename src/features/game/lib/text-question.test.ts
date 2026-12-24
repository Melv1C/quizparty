import { describe, expect, it } from 'vite-plus/test';

import { acceptAnswer } from './captain';
import { newGame, type Game, type Question } from './engine';
import { answerQuestion, moveOn, startGame } from './round';
import { playerView, tvView } from './views';

const NAMES = ['Léa', 'Tom', 'Zoé', 'Max'];

const CITY: Question = {
  type: 'text',
  text: 'Quelle ville surnomme-t-on « la Grosse Pomme » ?',
  rightAnswer: 'New York',
  variants: ['NYC'],
  theme: 'Géographie',
  funFact: 'Un journaliste sportif a popularisé ce surnom dans les années 1920.',
};

const start = (count = 2) => {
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

  const questions = Array.from({ length: count }, () => CITY);

  return startGame(game, { secret: 'Léa', questions, now: 0 });
};

const answer = (game: Game, [secret, text]: [string, string], now = 0) =>
  answerQuestion(game, { secret, answer: text, now });

const waitForNextStep = (game: Game) =>
  moveOn(game, { now: game.round?.endsAt ?? 0, connected: new Set<string>() });

const reveal = (game: Game) => waitForNextStep(waitForNextStep(game));

const revealTimeOf = (game: Game) => {
  const running = waitForNextStep(game);

  return tvView(waitForNextStep(running), running.round?.endsAt ?? 0).round?.timeLeft;
};

const accept = (game: Game, text: string, secret = 'Léa') =>
  acceptAnswer(game, { secret, answer: text });

const scoresOf = (game: Game) => tvView(game, 0).players.map(({ gain, points }) => [gain, points]);

const refusedOn = (game: Game, secret: string) => playerView(game, secret, 0).refusedAnswers;

const answeredByAll = (count?: number) => {
  let game = answer(start(count), ['Léa', 'new-york']);

  game = answer(game, ['Tom', 'Manhattan']);

  game = answer(game, ['Zoé', ' MANHATTAN !'], 15_000);

  return answer(game, ['Max', 'Boston']);
};

describe('a free-text question', () => {
  it('lasts 30 seconds, and the last answer counts', () => {
    const changed = answer(answer(start(), ['Tom', 'Boston']), ['Tom', 'nyc'], 15_000);

    expect(tvView(changed, 0).round?.timeLeft).toBe(30_000);
    expect(answer(changed, ['Tom', 'Boston'], 30_000)).toBe(changed);

    expect(scoresOf(reveal(changed))).toStrictEqual([
      [0, 0],
      [125, 125],
      [0, 0],
      [0, 0],
    ]);
  });

  it('refuses an answer of another type', () => {
    const game = start();

    expect(answerQuestion(game, { secret: 'Tom', answer: 0, now: 0 })).toBe(game);
  });

  it('keeps the answers secret until the signs go up', () => {
    const asked = answeredByAll();
    const running = waitForNextStep(asked);

    expect(tvView(asked, 0).players.map(player => player.answer)).toStrictEqual(
      NAMES.map(() => null),
    );

    expect(tvView(running, 0)).toMatchObject({
      players: [{ answer: 'new-york' }, { answer: 'Manhattan' }, {}, { answer: 'Boston' }],
      round: { type: 'text', rightAnswer: null },
    });
  });

  it('lists the refused answers on the phone of the captain, during the reveal only', () => {
    const running = waitForNextStep(answeredByAll());
    const revealed = waitForNextStep(running);

    expect(refusedOn(running, 'Léa')).toStrictEqual([]);
    expect(refusedOn(revealed, 'Léa')).toStrictEqual(['Manhattan', 'Boston']);
    expect(refusedOn(revealed, 'Tom')).toStrictEqual([]);
    expect(refusedOn(waitForNextStep(revealed), 'Léa')).toStrictEqual([]);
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
    const running = waitForNextStep(answeredByAll());
    const revealed = waitForNextStep(running);
    const ranking = waitForNextStep(revealed);

    expect(accept(revealed, 'Manhattan', 'Tom')).toBe(revealed);
    expect(accept(revealed, 'Chicago')).toBe(revealed);
    expect(accept(running, 'Manhattan')).toBe(running);
    expect(accept(ranking, 'Manhattan')).toBe(ranking);
  });

  it('gives the captain more time when an answer was refused', () => {
    const allRight = answer(start(), ['Tom', 'NYC']);

    expect(revealTimeOf(answeredByAll())).toBe(12_000);
    expect(revealTimeOf(allRight)).toBe(9000);
  });
});
