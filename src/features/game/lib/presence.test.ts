import { describe, expect, it } from 'vite-plus/test';

import { joinGame, newGame, type Game, type Question } from './engine';
import { updatePresence } from './presence';
import { answerQuestion, moveOn, startGame } from './round';
import { playerView, tvView } from './views';

const SECOND = 1000;

const QUESTIONS: Question[] = ['Question 1', 'Question 2'].map(text => ({
  type: 'choice',
  text,
  choices: ['Gand', 'Liège', 'Bruxelles', 'Namur'],
  rightAnswer: 2,
  theme: 'Géographie',
  funFact: 'Bruxelles a 19 communes.',
}));

const join = (game: Game, name: string) => {
  const joined = joinGame(game, {
    secret: name,
    name,
    look: { colour: 'red', hat: 'crown', face: 'happy' },
  });

  if (typeof joined === 'string') {
    throw new TypeError(`${name} was refused: ${joined}`);
  }

  return joined;
};

const lobby = () => {
  let game = newGame('4821', 'tv');

  for (const name of ['Léa', 'Tom', 'Zoé']) {
    game = join(game, name);
  }

  return game;
};

const start = (count = 2) =>
  startGame(lobby(), { secret: 'Léa', questions: QUESTIONS.slice(0, count), now: 0 });

const see = (game: Game, now: number, ...names: string[]) =>
  updatePresence(game, { now, connected: new Set(names) });

const waitForSteps = (game: Game, count: number) => {
  let next = game;

  for (let i = 0; i < count; i += 1) {
    next = moveOn(next, { now: next.round?.endsAt ?? 0, connected: new Set() });
  }

  return next;
};

const captainsOf = (game: Game) =>
  game.players
    .filter(({ secret }) => {
      const view = playerView(game, secret, 0);

      return view.type === 'player' && view.isCaptain;
    })
    .map(({ name }) => name);

describe(updatePresence, () => {
  it('shows on the TV who is disconnected, until they come back', () => {
    const without = see(lobby(), 0, 'Léa', 'Zoé');

    expect(tvView(without, 0).players).toMatchObject([
      { name: 'Léa', isConnected: true },
      { name: 'Tom', isConnected: false },
      { name: 'Zoé', isConnected: true },
    ]);

    expect(tvView(see(without, 1, 'Léa', 'Tom', 'Zoé'), 1).players).toMatchObject([
      { isConnected: true },
      { isConnected: true },
      { isConnected: true },
    ]);
  });

  it('hands the captain role over after 30 seconds, for good', () => {
    const gone = see(lobby(), 0, 'Tom', 'Zoé');
    const waiting = see(gone, 30 * SECOND - 1, 'Tom', 'Zoé');
    const handedOver = see(waiting, 30 * SECOND, 'Tom', 'Zoé');
    const back = see(handedOver, 31 * SECOND, 'Léa', 'Tom', 'Zoé');

    expect(captainsOf(waiting)).toStrictEqual(['Léa']);
    expect(captainsOf(handedOver)).toStrictEqual(['Tom']);
    expect(captainsOf(back)).toStrictEqual(['Tom']);
  });

  it('counts the 30 seconds again when the captain comes back in between', () => {
    const gone = see(lobby(), 0, 'Tom');
    const back = see(gone, 20 * SECOND, 'Léa', 'Tom');
    const goneAgain = see(back, 25 * SECOND, 'Tom');

    expect(captainsOf(see(goneAgain, 54 * SECOND, 'Tom'))).toStrictEqual(['Léa']);
    expect(captainsOf(see(goneAgain, 55 * SECOND, 'Tom'))).toStrictEqual(['Tom']);
  });

  it('passes over the disconnected players, and goes round to the first ones', () => {
    const toZoe = see(see(lobby(), 0, 'Zoé'), 30 * SECOND, 'Zoé');
    const toLea = see(see(toZoe, 40 * SECOND, 'Léa', 'Tom'), 70 * SECOND, 'Léa', 'Tom');

    expect(captainsOf(toZoe)).toStrictEqual(['Zoé']);
    expect(captainsOf(toLea)).toStrictEqual(['Léa']);
  });

  it('waits for someone to come back when everyone is gone', () => {
    const empty = see(see(lobby(), 0), 60 * SECOND);

    expect(captainsOf(empty)).toStrictEqual(['Léa']);
    expect(captainsOf(see(empty, 61 * SECOND, 'Tom'))).toStrictEqual(['Tom']);
  });
});

describe('a latecomer', () => {
  it('waits during the question, then plays the next one from 0 points', () => {
    const late = join(answerQuestion(start(), { secret: 'Tom', answer: 2, now: 0 }), 'Max');

    expect(tvView(late, 0).players.at(-1)).toMatchObject({ name: 'Max', isWaiting: true });

    expect(playerView(late, 'Max', 0)).toMatchObject({
      isWaiting: true,
      points: 0,
      round: { step: 'question', rightAnswer: null },
    });

    expect(answerQuestion(late, { secret: 'Max', answer: 2, now: 0 })).toBe(late);

    const next = waitForSteps(late, 4);
    const answered = answerQuestion(next, { secret: 'Max', answer: 2, now: 40 * SECOND });

    expect(playerView(next, 'Max', 0)).toMatchObject({
      isWaiting: false,
      points: 0,
      round: { step: 'question', text: 'Question 2' },
    });

    expect(playerView(answered, 'Max', 0)).toMatchObject({ answer: 2 });
  });

  it('can become the captain and start the next game from the podium', () => {
    const podium = waitForSteps(start(1), 3);
    const late = join(podium, 'Max');
    const captain = see(see(late, 0, 'Max'), 30 * SECOND, 'Max');

    expect(playerView(captain, 'Max', 0)).toMatchObject({
      isCaptain: true,
      isWaiting: true,
      canStart: true,
    });
  });
});
