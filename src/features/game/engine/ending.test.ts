import { describe, expect, it } from 'vite-plus/test';

import type { Game } from './game';
import { updatePresence } from './presence';
import type { Question } from './question';
import { moveOn } from './round';
import { answer, send, start, waitForSteps } from './test-game';
import { join, lobbyWith } from './test-lobby';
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

const pause = (game: Game) => send(game, { type: 'pause' });

const phases = () => {
  const { question, run, reveal, next: ranking } = phasesOf();

  const timed = Object.entries({ question, run, reveal, ranking });

  return [
    ...timed,
    ...timed.map(([step, game]) => [`${step}, paused`, pause(game)] as const),
    ['podium', phasesOf(1).next] as const,
  ];
};

const leave = (game: Game, secret: string) => send(game, { type: 'leave', secret });

const namesOf = (game: Game) => tvView(game, 0).players.map(({ name }) => name);

const isCaptain = (game: Game, secret: string) => {
  const view = playerView(game, secret, 0);

  return view.type === 'player' && view.isCaptain;
};

const stop = (game: Game, secret: string) => send(game, { type: 'stop', secret });

describe('the stop of a game', () => {
  it.each(phases())('brings the captain back from the %s to the same lobby', (_step, game) => {
    expect(stop(game, 'Léa')).toStrictEqual({ ...lobby(), playedWorld: game.world });
  });

  it.each(phases())('is refused to another player during the %s', (_step, game) => {
    expect(stop(game, 'Tom')).toBe(game);
  });
});

describe('a player who leaves', () => {
  it.each([['lobby', lobby()] as const, ...phases()])('is gone during the %s', (_step, game) => {
    const left = leave(game, 'Tom');

    expect(namesOf(left)).toStrictEqual(['Léa', 'Zoé']);
    expect(isCaptain(left, 'Léa')).toBe(true);
    expect(playerView(left, 'Tom', 0)).toStrictEqual({ type: 'left' });
    expect(tvView(left, 0).round).toStrictEqual(tvView(game, 0).round);
  });

  it.each([['lobby', lobby()] as const, ...phases()])(
    'hands the captain role over at once during the %s',
    (_step, game) => {
      expect(isCaptain(leave(game, 'Léa'), 'Tom')).toBe(true);
    },
  );

  it('hands the captain role over to a connected player', () => {
    const withoutTom = updatePresence(lobby(), { now: 0, connected: new Set(['Léa', 'Zoé']) });

    expect(isCaptain(leave(withoutTom, 'Léa'), 'Zoé')).toBe(true);
  });

  it('no longer holds up the question', () => {
    const started = start(lobby(), QUESTIONS);
    const asked = answer(answer(started, ['Léa', 13]), ['Zoé', 12]);
    const presence = { now: 1000, connected: new Set(NAMES) };

    expect(moveOn(asked, presence)).toBe(asked);
    expect(moveOn(leave(asked, 'Tom'), presence).round).toMatchObject({ step: 'run' });
  });

  it('gives their place to the others before the reveal, and changes no points after it', () => {
    const { run, next: podium } = phasesOf(1);

    const reveal = waitForSteps(leave(run, 'Tom'), 2);

    expect(tvView(reveal, 0).players).toMatchObject([
      { name: 'Léa', points: 140 },
      { name: 'Zoé', points: 260 },
    ]);

    expect(tvView(leave(podium, 'Tom'), 0).players).toMatchObject([
      { name: 'Léa', gain: 140, points: 140 },
      { name: 'Zoé', gain: 160, points: 160 },
    ]);
  });

  it.each([['lobby', lobby()] as const, ...phases()])(
    'leaves a lobby where the next one to join is the captain, after the %s',
    (_step, game) => {
      const empty = leave(leave(leave(game, 'Léa'), 'Tom'), 'Zoé');
      const again = join(empty, 'Max');

      expect(tvView(again, 0)).toMatchObject({ players: [{ name: 'Max' }], round: null });
      expect(isCaptain(again, 'Max')).toBe(true);
    },
  );
});
