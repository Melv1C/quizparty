import { describe, expect, it } from 'vite-plus/test';

import { joinGame, newGame, type Game, type Question } from './engine';
import { answerQuestion, moveOn, startGame } from './round';
import { playerView, tvView } from './views';

const LOOK = { colour: 'red', hat: 'crown', face: 'happy' } as const;

const START = 1_000_000;
const SECOND = 1000;

const QUESTION: Question = {
  type: 'choice',
  text: 'Quelle est la capitale de la Belgique ?',
  choices: ['Gand', 'Liège', 'Bruxelles', 'Namur'],
  rightAnswer: 2,
  theme: 'Géographie',
  funFact: 'La ville de Bruxelles n’est qu’une des 19 communes de sa région.',
};

const join = (game: Game, name: string) => {
  const result = joinGame(game, { secret: `secret of ${name}`, name, look: LOOK });

  if (typeof result === 'string') {
    throw new TypeError(`${name} was refused: ${result}`);
  }

  return result;
};

const gameWith = (...names: string[]) => {
  let game = newGame('4821', 'tv');

  for (const name of names) {
    game = join(game, name);
  }

  return game;
};

const start = (game: Game, { name = 'Léa', count = 2, now = START } = {}) =>
  startGame(game, {
    secret: `secret of ${name}`,
    questions: Array.from({ length: count }, (_, i) => ({
      ...QUESTION,
      text: `Question ${i + 1}`,
    })),
    now,
  });

const answer = (game: Game, [name, value]: [string, number], now = START) =>
  answerQuestion(game, { secret: `secret of ${name}`, answer: value, now });

const connected = (...names: string[]) => new Set(names.map(name => `secret of ${name}`));

const reveal = (game: Game, now: number) => {
  const running = moveOn(game, { now, connected: connected() });

  return moveOn(running, { now: now + 10 * SECOND, connected: connected() });
};

const waitForNextStep = (game: Game) =>
  moveOn(game, { now: game.round?.endsAt ?? 0, connected: connected() });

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
      gain: 0,
      place: 1,
      move: 0,
    };

    expect(tvView(gameWith('Léa', '  Tom   Tom '), START)).toStrictEqual({
      type: 'tv',
      code: '4821',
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

    expect(playerView(game, 'secret of Léa', START)).toMatchObject({
      name: 'Léa',
      isCaptain: true,
    });

    expect(playerView(game, 'secret of Tom', START)).toMatchObject({
      name: 'Tom',
      isCaptain: false,
    });
  });

  it('refuses an empty name and a name already used, whatever its capitals', () => {
    const game = gameWith('Léa');

    expect(joinGame(game, { secret: 'new', name: '  ', look: LOOK })).toBe('name-empty');
    expect(joinGame(game, { secret: 'new', name: ' LÉA ', look: LOOK })).toBe('name-taken');
  });

  it('refuses a 13th player', () => {
    const game = gameWith(...Array.from({ length: 12 }, (_, i) => `Player ${i + 1}`));

    expect(joinGame(game, { secret: 'new', name: 'Player 13', look: LOOK })).toBe('game-full');
  });
});

describe(startGame, () => {
  it('starts for the captain only, from 2 players on', () => {
    const [alone, together] = [gameWith('Léa'), gameWith('Léa', 'Tom')];

    expect(start(alone)).toBe(alone);
    expect(start(together, { name: 'Tom' })).toBe(together);
    expect(stepOf(start(together))).toBe('question');
  });

  it('starts again only after the podium, with the same players and no points', () => {
    const asked = answer(start(gameWith('Léa', 'Tom'), { count: 1 }), ['Tom', 2]);
    const revealed = waitForNextStep(waitForNextStep(asked));
    const podium = waitForNextStep(revealed);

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
    const everyone = connected('Léa', 'Tom', 'Zoé');
    const answered = answer(answer(answer(game, ['Zoé', 2]), ['Léa', 2]), ['Tom', 2]);

    expect(playerView(answered, 'secret of Zoé', START)).toMatchObject({ isWaiting: true });
    expect(stepOf(moveOn(answered, { now: START, connected: everyone }))).toBe('run');
    expect(pointsOf(reveal(answered, START + 20 * SECOND))).toStrictEqual([150, 150, 0]);
  });
});

describe(answerQuestion, () => {
  it('keeps the choices and the right answer secret until the players run', () => {
    const game = answer(start(gameWith('Léa', 'Tom')), ['Tom', 3], START + SECOND);

    const round = {
      step: 'question',
      type: 'choice',
      text: 'Question 1',
      choices: ['Gand', 'Liège', 'Bruxelles', 'Namur'],
      timeLeft: 19 * SECOND,
      isPaused: false,
      rightAnswer: null,
      funFact: null,
      isLast: false,
    };

    const player = {
      points: 0,
      isConnected: true,
      isWaiting: false,
      answer: null,
      gain: 0,
      place: 1,
      move: 0,
    };

    expect(tvView(game, START + SECOND)).toStrictEqual({
      type: 'tv',
      code: '4821',
      secret: 'tv',
      players: [
        { name: 'Léa', look: LOOK, hasAnswered: false, ...player },
        { name: 'Tom', look: { ...LOOK, colour: 'orange' }, hasAnswered: true, ...player },
      ],
      round,
    });

    expect(playerView(game, 'secret of Léa', START + SECOND)).toMatchObject({
      answer: null,
      round,
    });

    expect(playerView(game, 'secret of Tom', START + SECOND)).toMatchObject({ answer: 3, round });
  });

  it('counts the last choice, with a bonus for its own time', () => {
    let game = start(gameWith('Léa', 'Tom', 'Zoé'));

    game = answer(game, ['Léa', 2], START + 2 * SECOND);

    game = answer(game, ['Léa', 2], START + 8 * SECOND);

    game = answer(game, ['Tom', 2]);

    game = answer(game, ['Tom', 0], START + 4 * SECOND);

    game = answer(game, ['Zoé', 1]);

    game = answer(game, ['Zoé', 2], START + 10 * SECOND);

    expect(pointsOf(reveal(game, START + 20 * SECOND))).toStrictEqual([145, 0, 125]);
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
    const everyone = connected('Léa', 'Tom');

    expect(moveOn(game, { now: START + 20 * SECOND - 1, connected: everyone })).toBe(game);
    expect(stepOf(moveOn(game, { now: START + 20 * SECOND, connected: everyone }))).toBe('run');
  });

  it('ends the question early once every connected player has answered', () => {
    const game = answer(start(gameWith('Léa', 'Tom')), ['Léa', 2]);

    const withoutTom = moveOn(game, { now: START, connected: connected('Léa') });

    expect(moveOn(game, { now: START, connected: connected('Léa', 'Tom') })).toBe(game);
    expect(moveOn(game, { now: START, connected: connected() })).toBe(game);
    expect(stepOf(withoutTom)).toBe('run');
  });

  it('shows where the players run, then the right answer and the points', () => {
    const asked = start(gameWith('Léa', 'Tom', 'Zoé'));
    const answered = answer(answer(asked, ['Léa', 2]), ['Tom', 0]);
    const running = moveOn(answered, { now: START, connected: connected('Léa', 'Tom') });

    expect(tvView(running, START)).toMatchObject({
      players: [
        { answer: 2, points: 0, gain: 0 },
        { answer: 0, points: 0, gain: 0 },
        { answer: null, points: 0, gain: 0 },
      ],
      round: { step: 'run', rightAnswer: null },
    });

    const revealed = moveOn(running, { now: START + 10 * SECOND, connected: connected() });

    expect(tvView(revealed, START)).toMatchObject({
      players: [
        { points: 150, gain: 150 },
        { points: 0, gain: 0 },
        { points: 0, gain: 0 },
      ],
      round: { step: 'reveal', rightAnswer: 2, funFact: QUESTION.funFact },
    });

    expect(playerView(revealed, 'secret of Léa', START)).toMatchObject({ gain: 150, points: 150 });
    expect(playerView(revealed, 'secret of Zoé', START)).toMatchObject({ gain: 0, answer: null });
  });
});
