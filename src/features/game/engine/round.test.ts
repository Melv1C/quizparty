import { describe, expect, it } from 'vite-plus/test';

import {
  answer as answerAt,
  moveOn,
  start as startWith,
  waitForSteps,
} from '@/features/game/engine/test/game';
import { join, lobbyWith, LOOK } from '@/features/game/engine/test/lobby';

import type { Game } from './game';
import { joinGame } from './join';
import { updatePresence } from './presence';
import type { Question } from './question';
import { playerView, tvView } from './views';

const START = 1_000_000;
const SECOND = 1000;

const QUESTION: Question = {
  type: 'choice',
  text: 'Quelle est la capitale de la Belgique ?',
  choices: ['Gand', 'Liège', 'Bruxelles', 'Namur'],
  rightAnswer: 2,
  theme: 'Géographie',
  explanation: 'La ville de Bruxelles n’est qu’une des 19 communes de sa région.',
};

const gameWith = (...names: string[]) => lobbyWith(names);

const start = (game: Game, { name = 'Léa', count = 2 } = {}) =>
  startWith(
    game,
    Array.from({ length: count }, (_, i) => ({ ...QUESTION, text: `Question ${i + 1}` })),
    { secret: name, now: START },
  );

const answer = (game: Game, given: [string, number], now = START) => answerAt(game, given, now);

const reveal = (game: Game, now: number) => waitForSteps(moveOn(game, now), 2);

const pointsOf = (game: Game, now = START) => tvView(game, now).players.map(({ points }) => points);

const stepOf = (game: Game) => tvView(game, START).round?.step;

describe(joinGame, () => {
  it('shows the players on the TV in joining order, without their secrets', () => {
    const player = {
      points: 0,
      isConnected: true,
      isWaiting: false,
      hasAnswered: false,
      answer: null,
      faster: 0,
      gain: 0,
      isRight: false,
      place: 1,
      placeBefore: 1,
      move: 0,
      gesture: null,
      line: null,
    };

    expect(tvView(gameWith('Léa', '  Tom   Tom '), START)).toStrictEqual({
      type: 'tv',
      code: '4821',
      world: 'toy-box',
      secret: 'tv',
      players: [
        { name: 'Léa', look: LOOK, ...player },
        { name: 'Tom Tom', look: { ...LOOK, colour: 'orange' }, ...player },
      ],
      round: null,
    });
  });

  it('makes the first player the captain', () => {
    const game = gameWith('Léa', 'Tom');

    expect(playerView(game, 'Léa', START)).toMatchObject({
      name: 'Léa',
      captain: {},
    });

    expect(playerView(game, 'Tom', START)).toMatchObject({
      name: 'Tom',
      captain: null,
    });
  });

  it('refuses an empty name and a name already used, whatever its capitals', () => {
    const game = gameWith('Léa');

    expect(joinGame(game, { secret: 'new', name: '  ', look: LOOK, now: START })).toBe(
      'name-empty',
    );

    expect(joinGame(game, { secret: 'new', name: ' LÉA ', look: LOOK, now: START })).toBe(
      'name-taken',
    );
  });

  it('refuses a 13th player', () => {
    const game = gameWith(...Array.from({ length: 12 }, (_, i) => `Player ${i + 1}`));

    expect(joinGame(game, { secret: 'new', name: 'Player 13', look: LOOK, now: START })).toBe(
      'game-full',
    );
  });

  it('gives the seat of whoever left the longest ago, never answered, and is gone for 30 seconds', () => {
    const names = Array.from({ length: 12 }, (_, i) => `Player ${i + 1}`);
    const started = start(gameWith(...names), { name: 'Player 1' });
    const answered = answer(started, ['Player 2', 0]);

    const leave = (game: Game, now: number, ...gone: string[]) =>
      updatePresence(game, {
        now,
        connected: new Set(names.filter(name => !gone.includes(name))),
      });

    const first = leave(answered, START, 'Player 2', 'Player 5');
    const both = leave(first, START + 1, 'Player 2', 'Player 5', 'Player 4');

    const joinAt = (now: number) =>
      joinGame(both, { secret: 'new', name: 'Player 13', look: LOOK, now });

    expect(joinAt(START + 29_999)).toBe('game-full');

    const seats = names.filter(name => name !== 'Player 5').map(name => ({ name }));

    expect(joinAt(START + 60_000)).toMatchObject({ players: [...seats, { name: 'Player 13' }] });
  });
});

describe('a start', () => {
  it('starts for the captain only, from 2 players on', () => {
    const [alone, together] = [gameWith('Léa'), gameWith('Léa', 'Tom')];

    expect(start(alone)).toBe(alone);
    expect(start(together, { name: 'Tom' })).toBe(together);
    expect(stepOf(start(together))).toBe('question');
  });

  it('starts again only after the podium, with the same players and no points', () => {
    const asked = answer(start(gameWith('Léa', 'Tom'), { count: 1 }), ['Tom', 2]);
    const revealed = waitForSteps(asked, 3);
    const podium = waitForSteps(revealed);

    expect(start(asked)).toBe(asked);
    expect(start(revealed)).toBe(revealed);
    expect(pointsOf(podium)).toStrictEqual([0, 300]);

    expect(tvView(start(podium), START)).toMatchObject({
      players: [
        { name: 'Léa', points: 0, hasAnswered: false },
        { name: 'Tom', points: 0, hasAnswered: false },
      ],
      round: { step: 'question', timeLeft: 20 * SECOND },
    });
  });

  it('leaves a player who joins during a question out of it', () => {
    const game = join(start(gameWith('Léa', 'Tom')), 'Zoé');
    const answered = answer(answer(answer(game, ['Zoé', 2]), ['Léa', 2]), ['Tom', 2]);

    expect(playerView(answered, 'Zoé', START)).toMatchObject({ isWaiting: true });
    expect(stepOf(moveOn(answered, START))).toBe('run');
    expect(pointsOf(reveal(answered, START + 20 * SECOND))).toStrictEqual([150, 150, 0]);
  });
});

describe('an answer', () => {
  it('keeps the choices and the right answer secret until the players run', () => {
    const game = answer(start(gameWith('Léa', 'Tom')), ['Tom', 3], START + SECOND);

    const round = {
      step: 'question',
      type: 'choice',
      text: 'Question 1',
      choices: ['Gand', 'Liège', 'Bruxelles', 'Namur'],
      timeLeft: 19 * SECOND,
      fullTime: 20 * SECOND,
      isPaused: false,
      rightAnswer: null,
      explanation: null,
      position: 1,
      total: 2,
      isLast: false,
    };

    const player = {
      points: 0,
      isConnected: true,
      isWaiting: false,
      answer: null,
      faster: 0,
      gain: 0,
      isRight: false,
      place: 1,
      placeBefore: 1,
      move: 0,
      gesture: null,
      line: null,
    };

    expect(tvView(game, START + SECOND)).toStrictEqual({
      type: 'tv',
      code: '4821',
      world: 'toy-box',
      secret: 'tv',
      players: [
        { name: 'Léa', look: LOOK, hasAnswered: false, ...player },
        { name: 'Tom', look: { ...LOOK, colour: 'orange' }, hasAnswered: true, ...player },
      ],
      round,
    });

    expect(playerView(game, 'Léa', START + SECOND)).toMatchObject({
      answer: null,
      round,
    });

    expect(playerView(game, 'Tom', START + SECOND)).toMatchObject({ answer: 3, round });
  });

  it('keeps the first choice, with a bonus for its time', () => {
    let game = start(gameWith('Léa', 'Tom', 'Zoé'));

    game = answer(game, ['Léa', 2], START + 2 * SECOND);

    game = answer(game, ['Tom', 0], START + 4 * SECOND);

    expect(answer(game, ['Léa', 0], START + 8 * SECOND)).toBe(game);
    expect(answer(game, ['Tom', 2], START + 8 * SECOND)).toBe(game);

    game = answer(game, ['Zoé', 2], START + 10 * SECOND);

    expect(pointsOf(reveal(game, START + 20 * SECOND))).toStrictEqual([145, 0, 125]);
  });

  it('tells how many players were faster, even by a moment', () => {
    let game = start(gameWith('Léa', 'Tom', 'Zoé', 'Max'));

    game = answer(game, ['Zoé', 0], START + 2 * SECOND);

    game = answer(game, ['Léa', 2], START + 2 * SECOND + 50);

    game = answer(game, ['Max', 1], START + 9 * SECOND);

    expect(tvView(game, START).players.map(({ faster }) => faster)).toStrictEqual([1, 0, 0, 2]);
  });

  it('refuses a choice that does not exist', () => {
    const game = start(gameWith('Léa', 'Tom'));

    expect(answer(game, ['Léa', 4])).toBe(game);
    expect(answer(game, ['Léa', 0.5])).toBe(game);
  });

  it('refuses a choice once time is up', () => {
    const game = start(gameWith('Léa', 'Tom'));

    expect(answer(game, ['Léa', 2], START + 20 * SECOND)).toBe(game);
  });
});

describe(moveOn, () => {
  it('ends the question after 20 seconds', () => {
    const game = answer(start(gameWith('Léa', 'Tom')), ['Léa', 2]);

    expect(moveOn(game, START + 20 * SECOND - 1)).toBe(game);
    expect(stepOf(moveOn(game, START + 20 * SECOND))).toBe('run');
  });

  it('runs a question that nobody is connected to until its timer', () => {
    const answered = answer(start(gameWith('Léa', 'Tom')), ['Léa', 2]);
    const game = updatePresence(answered, { now: START, connected: new Set() });

    expect(moveOn(game, START + 20 * SECOND - 1)).toBe(game);
    expect(stepOf(moveOn(game, START + 20 * SECOND))).toBe('run');
  });

  it('shows where the players run, who falls, then the right answer and the points', () => {
    const asked = start(gameWith('Léa', 'Tom', 'Zoé'));
    const answered = answer(answer(asked, ['Léa', 2]), ['Tom', 0]);
    const running = waitForSteps(answered);

    expect(tvView(running, START)).toMatchObject({
      players: [
        { answer: 2, points: 0, gain: 0 },
        { answer: 0, points: 0, gain: 0 },
        { answer: null, points: 0, gain: 0 },
      ],
      round: { step: 'run', rightAnswer: null },
    });

    const falling = waitForSteps(running);

    expect(tvView(falling, START)).toMatchObject({
      players: [
        { points: 0, gain: 150 },
        { points: 0, gain: 0 },
        { points: 0, gain: 0 },
      ],
      round: { step: 'fall', rightAnswer: 2, explanation: null },
    });

    const revealed = waitForSteps(falling);

    expect(tvView(revealed, START)).toMatchObject({
      players: [
        { points: 150, gain: 150 },
        { points: 0, gain: 0 },
        { points: 0, gain: 0 },
      ],
      round: { step: 'reveal', rightAnswer: 2, explanation: QUESTION.explanation },
    });

    expect(playerView(revealed, 'Léa', START)).toMatchObject({ gain: 150, points: 150 });

    expect(playerView(revealed, 'Zoé', START)).toMatchObject({
      gain: 0,
      isRight: false,
      answer: null,
    });
  });
});
