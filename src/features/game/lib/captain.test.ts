import { describe, expect, it } from 'vite-plus/test';

import { kickPlayer, pauseGame, resumeGame, skipStep } from './captain';
import { newGame, type Game, type Question } from './engine';
import { answerQuestion, moveOn, startGame } from './round';
import { playerView, tvView } from './views';

const NAMES = ['Léa', 'Tom', 'Zoé'];

const QUESTIONS: Question[] = ['Question 1', 'Question 2'].map(text => ({
  type: 'number',
  text,
  rightAnswer: 10,
  theme: 'Géographie',
  funFact: 'Dix.',
}));

const lobby = () =>
  ({
    ...newGame('4821', 'tv'),
    captain: 'Léa',
    players: NAMES.map(name => ({
      secret: name,
      name,
      look: { colour: 'red', hat: 'crown', face: 'happy' },
      points: 0,
      leftAt: null,
    })),
  }) satisfies Game;

const waitForNextStep = (game: Game) =>
  moveOn(game, { now: game.round?.endsAt ?? 0, connected: new Set() });

const phasesOf = (count = 2) => {
  let question = startGame(lobby(), {
    secret: 'Léa',
    questions: QUESTIONS.slice(0, count),
    now: 0,
  });

  for (const [secret, answer] of [
    ['Léa', 13],
    ['Tom', 11],
    ['Zoé', 12],
  ] as const) {
    question = answerQuestion(question, { secret, answer, now: 0 });
  }

  const run = waitForNextStep(question);
  const reveal = waitForNextStep(run);

  return { question, run, reveal, next: waitForNextStep(reveal) };
};

const timedPhases = () => {
  const { question, run, reveal, next: ranking } = phasesOf();

  return Object.entries({ question, run, reveal, ranking });
};

const allPhases = () => [
  ...timedPhases(),
  ['lobby', lobby()] as const,
  ['podium', phasesOf(1).next] as const,
];

const endOf = (game: Game) => game.round?.endsAt ?? 0;

const pointsOf = (game: Game) => tvView(game, 0).players.map(({ points }) => points);

const everyone = new Set(NAMES);

const skip = (game: Game, now = endOf(game) - 1000) => skipStep(game, { secret: 'Léa', now });

const kick = (game: Game, name = 'Tom') => kickPlayer(game, { secret: 'Léa', name });

describe(pauseGame, () => {
  it.each(timedPhases())('stops the %s, then gives back the time that was left', (step, game) => {
    const end = endOf(game);
    const paused = pauseGame(game, { secret: 'Léa', now: end - 3000 });
    const later = end + 60_000;

    expect(moveOn(paused, { now: later, connected: everyone })).toBe(paused);
    expect(tvView(paused, later).round).toMatchObject({ step, isPaused: true, timeLeft: 3000 });

    expect(playerView(paused, 'Tom', later)).toMatchObject({
      round: { isPaused: true, timeLeft: 3000 },
    });

    const resumed = resumeGame(paused, { secret: 'Léa', now: later });

    expect(tvView(resumed, later).round).toMatchObject({ step, isPaused: false, timeLeft: 3000 });
    expect(endOf(resumed)).toBe(later + 3000);
  });

  it('refuses answers until the game goes on', () => {
    const { question } = phasesOf();
    const paused = pauseGame(question, { secret: 'Léa', now: 1000 });
    const change = { secret: 'Tom', answer: 10, now: 1000 };

    expect(answerQuestion(paused, change)).toBe(paused);

    const resumed = resumeGame(paused, { secret: 'Léa', now: 1000 });

    expect(playerView(answerQuestion(resumed, change), 'Tom', 1000)).toMatchObject({ answer: 10 });
  });

  it('keeps the time of the first of two pauses', () => {
    const paused = pauseGame(phasesOf().question, { secret: 'Léa', now: 1000 });

    expect(pauseGame(paused, { secret: 'Léa', now: 5000 })).toBe(paused);
  });

  it('does nothing in the lobby and on the podium', () => {
    for (const game of [lobby(), phasesOf(1).next]) {
      expect(pauseGame(game, { secret: 'Léa', now: 0 })).toBe(game);
    }
  });
});

describe(skipStep, () => {
  it.each(['question', 'run'] as const)(
    'goes from the %s to the next one, without points',
    step => {
      const skipped = skip(phasesOf()[step]);

      expect(pointsOf(skipped)).toStrictEqual([0, 0, 0]);

      expect(tvView(skipped, 0)).toMatchObject({
        players: NAMES.map(() => ({ hasAnswered: false })),
        round: { step: 'question', text: 'Question 2' },
      });
    },
  );

  it('goes from the last question to the podium, without points', () => {
    const skipped = skip(phasesOf(1).question);

    expect(tvView(skipped, 0)).toMatchObject({
      players: NAMES.map(() => ({ points: 0, gain: 0, place: 1 })),
      round: { step: 'podium' },
    });
  });

  it('shortens the reveal and the ranking, and keeps the points', () => {
    const ranking = skip(phasesOf().reveal);
    const next = skip(ranking);
    const podium = skip(phasesOf(1).reveal);

    expect(tvView(ranking, 0).round).toMatchObject({ step: 'ranking' });
    expect(tvView(next, 0).round).toMatchObject({ step: 'question', text: 'Question 2' });
    expect(pointsOf(next)).toStrictEqual([30, 100, 60]);
    expect(tvView(podium, 0).round).toMatchObject({ step: 'podium' });
  });

  it('ignores a second tap, which would skip what comes next', () => {
    const { question } = phasesOf();
    const skipped = skip(question, 5000);

    expect(skip(skipped, 5999)).toBe(skipped);
    expect(skip(skipped, 6000)).not.toBe(skipped);
  });

  it('does nothing in the lobby, on the podium and during a pause', () => {
    const paused = pauseGame(phasesOf().question, { secret: 'Léa', now: 5000 });

    for (const game of [lobby(), phasesOf(1).next, paused]) {
      expect(skip(game, 1e9)).toBe(game);
    }
  });
});

describe(kickPlayer, () => {
  it.each(allPhases())('removes the player for good during the %s', (_step, game) => {
    const kicked = kick(game);

    expect(tvView(kicked, 0).players.map(({ name }) => name)).toStrictEqual(['Léa', 'Zoé']);
    expect(playerView(kicked, 'Tom', 0)).toStrictEqual({ type: 'kicked' });
    expect(playerView(kicked, 'Zoé', 0)).toMatchObject({ type: 'player' });
  });

  it('gives the points of the question again, without the kicked player', () => {
    const kicked = kick(phasesOf().reveal);

    expect(tvView(kicked, 0).players).toMatchObject([
      { name: 'Léa', gain: 60, points: 60 },
      { name: 'Zoé', gain: 100, points: 100 },
    ]);
  });

  it('does not kick the captain or a stranger', () => {
    const game = lobby();

    expect(kick(game, 'Léa')).toBe(game);
    expect(kick(game, 'Max')).toBe(game);
  });

  it('shows the names to the captain only', () => {
    expect(playerView(lobby(), 'Léa', 0)).toMatchObject({ kickable: ['Tom', 'Zoé'] });
    expect(playerView(lobby(), 'Tom', 0)).toMatchObject({ kickable: [] });
  });
});

describe('a player who is not the captain', () => {
  it.each(allPhases())('cannot pause, resume, skip or kick during the %s', (_step, game) => {
    const now = Math.max(1000, endOf(game) - 1000);
    const paused = pauseGame(game, { secret: 'Léa', now });

    expect(pauseGame(game, { secret: 'Tom', now })).toBe(game);
    expect(resumeGame(paused, { secret: 'Tom', now })).toBe(paused);
    expect(skipStep(game, { secret: 'Tom', now })).toBe(game);
    expect(kickPlayer(game, { secret: 'Tom', name: 'Zoé' })).toBe(game);
  });
});
