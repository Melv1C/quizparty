import { momentOf } from '@/features/game/lib/lines';
import { REACTION_TIMES, type Gesture, type Line } from '@/features/game/lib/reactions';

import type { Game, Round } from './game';
import { wasRight } from './score';

/** Whether it is the time of the reactions for this player: everyone has seen the result, and they played. */
export const canReact = (round: Round | null, secret: string, now: number) =>
  round !== null &&
  round.reactionsAt !== null &&
  round.answers.has(secret) &&
  (round.pausedAt ?? now) >= round.reactionsAt;

const withTimeLeft = <Reaction extends { beganAt: number }>(
  reaction: Reaction | undefined,
  time: number,
  now: number,
) => {
  const timeLeft = reaction === undefined ? 0 : reaction.beganAt + time - now;

  return reaction === undefined || timeLeft <= 0 ? null : { ...reaction, timeLeft };
};

/** What a player is doing and saying now. */
export const reactionsOf = (round: Round | null, secret: string, now: number) => ({
  gesture: withTimeLeft(round?.gestures.get(secret), REACTION_TIMES.gesture, now),
  line: withTimeLeft(round?.lines.get(secret), REACTION_TIMES.line, now),
});

const isReady = (round: Round | null, secret: string, now: number): round is Round =>
  round?.pausedAt === null && canReact(round, secret, now);

/** Make the character of a player move, once the last gesture is over. */
export function playGesture(
  game: Game,
  { secret, gesture, now }: { secret: string; gesture: Gesture; now: number },
) {
  const { round } = game;

  if (!isReady(round, secret, now) || reactionsOf(round, secret, now).gesture !== null) {
    return game;
  }

  const gestures = new Map(round.gestures).set(secret, { gesture, beganAt: now });

  return { ...game, round: { ...round, gestures } };
}

/** Make a player say one of the lines of this moment, once the last one is over. */
export function sayLine(
  game: Game,
  { secret, line, now }: { secret: string; line: Line; now: number },
) {
  const { round } = game;

  if (
    !isReady(round, secret, now) ||
    reactionsOf(round, secret, now).line !== null ||
    line.moment !== momentOf(round.step, wasRight(round, secret))
  ) {
    return game;
  }

  const lines = new Map(round.lines).set(secret, { line, beganAt: now });

  return { ...game, round: { ...round, lines } };
}

/** The next time when the reactions open, or when one is over. */
export const reactionsChangeAt = ({ round }: Game, now: number) => {
  if (round === null) {
    return null;
  }

  const next = Math.min(
    ...[
      round.reactionsAt ?? Infinity,
      ...[...round.gestures.values()].map(({ beganAt }) => beganAt + REACTION_TIMES.gesture),
      ...[...round.lines.values()].map(({ beganAt }) => beganAt + REACTION_TIMES.line),
    ].filter(time => time > now),
  );

  return next === Infinity ? null : next;
};
