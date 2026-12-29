import { isAnswering } from '@/features/game/lib/entered-step';

import type { Game, Round } from './game';

const DROPPED_PHONE_WAIT = 5000;

const answersEndOf = ({ players }: Game, { step, answers, askedAt, beganAt }: Round) => {
  const asked = players.filter(({ secret }) => answers.has(secret));

  if (asked.every(({ leftAt }) => leftAt !== null)) {
    return Infinity;
  }

  const waitFor = (leftAt: number) =>
    DROPPED_PHONE_WAIT +
    (step === 'vote' && leftAt >= askedAt ? Math.max(leftAt, beganAt) : leftAt);

  const waits = asked
    .filter(({ secret }) => answers.get(secret) === null)
    .map(({ leftAt }) => (leftAt === null ? Infinity : waitFor(leftAt)));

  return Math.max(beganAt, ...waits);
};

/** When the step ends by itself: null without a round, at the ranking, on the podium and during a pause. */
export const stepEndOf = (game: Game) => {
  const { round } = game;

  if (round === null || round.pausedAt !== null || round.endsAt === null) {
    return null;
  }

  return isAnswering(round) ? Math.min(round.endsAt, answersEndOf(game, round)) : round.endsAt;
};

/** The time until the step ends, in milliseconds. It stands still during a pause. */
export const timeLeft = ({ endsAt, pausedAt }: Round, now: number) =>
  endsAt === null ? 0 : Math.max(0, endsAt - (pausedAt ?? now));

export const pauseGame = (game: Game, now: number) =>
  game.round === null || stepEndOf(game) === null
    ? game
    : { ...game, round: { ...game.round, pausedAt: now } };

/** Go on with the time that was left at the pause. */
export const resumeGame = (game: Game, now: number) => {
  const { round } = game;

  return round === null || round.pausedAt === null
    ? game
    : {
        ...game,
        round: {
          ...round,
          endsAt: now + timeLeft(round, now),
          reactionsAt: round.reactionsAt === null ? null : round.reactionsAt + now - round.pausedAt,
          pausedAt: null,
        },
      };
};
