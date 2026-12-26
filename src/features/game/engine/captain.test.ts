import { describe, expect, it } from 'vite-plus/test';

import type { Game } from './game';
import type { Question } from './question';
import { moveOn } from './round';
import { answer, send, start, waitForSteps } from './test-game';
import { lobbyWith } from './test-lobby';
import { playerView, tvView } from './views';

const NAMES = ['Léa', 'Tom', 'Zoé'];

const QUESTIONS: Question[] = ['Question 1', 'Question 2'].map(text => ({
  type: 'number',
  text,
  rightAnswer: 10,
  margin: 10,
  theme: 'Géographie',
  funFact: 'Dix.',
}));

const lobby = () => lobbyWith(NAMES);

const phasesOf = (count = 2) => {
  const asked = start(lobby(), QUESTIONS.slice(0, count));
  const question = answer(answer(answer(asked, ['Léa', 13]), ['Tom', 11]), ['Zoé', 12]);
  const run = waitForSteps(question);
  const fall = waitForSteps(run);
  const reveal = waitForSteps(fall);

  return { question, run, fall, reveal, next: waitForSteps(reveal) };
};

const timedPhases = () => {
  const { question, run, fall, reveal } = phasesOf();

  return Object.entries({ question, run, fall, reveal });
};

const allPhases = () => [
  ...timedPhases(),
  ['ranking', phasesOf().next] as const,
  ['lobby', lobby()] as const,
  ['podium', phasesOf(1).next] as const,
];

const endOf = (game: Game) => game.round?.endsAt ?? 0;

const pointsOf = (game: Game) => tvView(game, 0).players.map(({ points }) => points);

const everyone = new Set(NAMES);

const pause = (game: Game, now: number, secret = 'Léa') =>
  send(game, { type: 'pause', secret, now });

const resume = (game: Game, now: number, secret = 'Léa') =>
  send(game, { type: 'resume', secret, now });

const skip = (game: Game, now = endOf(game) - 1000, secret = 'Léa') =>
  send(game, { type: 'skip', secret, now });

const kick = (game: Game, name = 'Tom', secret = 'Léa') =>
  send(game, { type: 'kick', name, secret });

describe('a pause', () => {
  it.each(timedPhases())('stops the %s, then gives back the time that was left', (step, game) => {
    const end = endOf(game);
    const paused = pause(game, end - 3000);
    const later = end + 60_000;

    expect(moveOn(paused, { now: later, connected: everyone })).toBe(paused);
    expect(tvView(paused, later).round).toMatchObject({ step, isPaused: true, timeLeft: 3000 });

    expect(playerView(paused, 'Tom', later)).toMatchObject({
      round: { isPaused: true, timeLeft: 3000 },
    });

    const resumed = resume(paused, later);

    expect(tvView(resumed, later).round).toMatchObject({ step, isPaused: false, timeLeft: 3000 });
    expect(endOf(resumed)).toBe(later + 3000);
  });

  it('refuses answers until the game goes on', () => {
    const paused = pause(start(lobby(), QUESTIONS), 1000);

    expect(answer(paused, ['Tom', 10], 1000)).toBe(paused);

    const resumed = resume(paused, 1000);

    expect(playerView(answer(resumed, ['Tom', 10], 1000), 'Tom', 1000)).toMatchObject({
      answer: 10,
    });
  });

  it('keeps the time of the first of two pauses', () => {
    const paused = pause(phasesOf().question, 1000);

    expect(pause(paused, 5000)).toBe(paused);
  });

  it('does nothing in the lobby, at the ranking and on the podium', () => {
    for (const game of [lobby(), phasesOf().next, phasesOf(1).next]) {
      expect(pause(game, 0)).toBe(game);
    }
  });
});

describe('a skip', () => {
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

  it('cuts the fall short, and gives the points', () => {
    const reveal = skip(phasesOf().fall);

    expect(tvView(reveal, 0).round).toMatchObject({ step: 'reveal' });
    expect(pointsOf(reveal)).toStrictEqual([70, 140, 80]);
  });

  it('cuts the reveal short, and keeps the points', () => {
    const ranking = skip(phasesOf().reveal);
    const podium = skip(phasesOf(1).reveal);

    expect(tvView(ranking, 0).round).toMatchObject({ step: 'ranking' });
    expect(pointsOf(ranking)).toStrictEqual([70, 140, 80]);
    expect(tvView(podium, 0).round).toMatchObject({ step: 'podium' });
  });

  it('ignores a second tap, which would skip what comes next', () => {
    const { question } = phasesOf();
    const skipped = skip(question, 5000);

    expect(skip(skipped, 5999)).toBe(skipped);
    expect(skip(skipped, 6000)).not.toBe(skipped);
  });

  it('does nothing in the lobby, on the podium and during a pause', () => {
    const paused = pause(phasesOf().question, 5000);

    for (const game of [lobby(), phasesOf(1).next, paused]) {
      expect(skip(game, 1e9)).toBe(game);
    }
  });
});

describe('the ranking', () => {
  it('stays until the captain asks for the next question', () => {
    const { next: ranking } = phasesOf();
    const later = 3_600_000;

    expect(moveOn(ranking, { now: later, connected: everyone })).toBe(ranking);
    expect(skip(ranking, later, 'Tom')).toBe(ranking);

    expect(tvView(skip(ranking, later), later)).toMatchObject({
      players: [{ points: 70 }, { points: 140 }, { points: 80 }],
      round: { step: 'question', text: 'Question 2', timeLeft: 30_000 },
    });
  });
});

describe('a kick', () => {
  it.each(allPhases())('removes the player for good during the %s', (_step, game) => {
    const kicked = kick(game);

    expect(tvView(kicked, 0).players.map(({ name }) => name)).toStrictEqual(['Léa', 'Zoé']);
    expect(playerView(kicked, 'Tom', 0)).toStrictEqual({ type: 'kicked' });
    expect(playerView(kicked, 'Zoé', 0)).toMatchObject({ type: 'player' });
  });

  it('gives the points of the question again, without the kicked player', () => {
    const kicked = kick(phasesOf().reveal);

    expect(tvView(kicked, 0).players).toMatchObject([
      { name: 'Léa', gain: 70, points: 70 },
      { name: 'Zoé', gain: 130, points: 130 },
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
    const paused = pause(game, now);

    expect(pause(game, now, 'Tom')).toBe(game);
    expect(resume(paused, now, 'Tom')).toBe(paused);
    expect(skip(game, now, 'Tom')).toBe(game);
    expect(kick(game, 'Zoé', 'Tom')).toBe(game);
  });
});
