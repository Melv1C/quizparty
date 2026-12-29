import type { RoundView } from '@/features/game/lib/round-view';

const FIRST = 0.8;

const PLATFORMS = { gap: 0.75, lastGap: 1.05, alone: 1.5, rest: 0.4 };
const PIECES = { last: 2.1, rest: 0.65 };

const LIES = { empty: 0.4, voted: 0.95, manyVoted: 0.75, many: 6, beforeLast: 0.5, rest: 0.2 };

/** When the wrong platforms of a choice fall, one by one, in seconds after the first tremor. The last one takes its time. */
export const platformFalls = (choices: number) => {
  const { gap, lastGap, alone } = PLATFORMS;
  const early = Array.from({ length: Math.max(0, choices - 2) }, (_, rank) => FIRST + rank * gap);
  const before = early.at(-1);

  return [...early, before === undefined ? alone : before + lastGap];
};

/** When `count` pieces of the ruler or blocks fall, one by one. The gaps grow, but the last one always falls at the same time. */
export const pieceFalls = (count: number) =>
  Array.from({ length: count }, (_, rank) => {
    const progress = count === 1 ? 1 : rank / (count - 1);

    return FIRST + (PIECES.last - FIRST) * progress ** 1.25;
  });

/**
 * When the lies of a bluff fall, one by one, and when everyone knows the truth, in seconds after the
 * first tremor. `votes` has how many players each one trapped, in the order they fall. What follows
 * a fall is the time to read it, so it says nothing about the next one.
 */
export const lieFalls = (votes: number[]) => {
  const { empty, voted, manyVoted, many, beforeLast, rest } = LIES;
  const reading = votes.filter(count => count > 0).length > many ? manyVoted : voted;
  const falls: number[] = [];
  let at = FIRST;

  for (const [rank, count] of votes.entries()) {
    falls.push(at);

    at += (count > 0 ? reading : empty) + (rank === votes.length - 2 ? beforeLast : 0);
  }

  return { falls, toldAt: at + rest };
};

/** When everyone knows who is right, in seconds after the first tremor. It says nothing about the answers. */
export const toldAt = (
  question:
    | Pick<Extract<RoundView, { type: 'choice' }>, 'type' | 'choices'>
    | { type: 'number' | 'text' },
) =>
  question.type === 'choice'
    ? Math.max(...platformFalls(question.choices.length)) + PLATFORMS.rest
    : PIECES.last + PIECES.rest;
