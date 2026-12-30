const FIRST = 0.8;

const PLATFORMS = { gap: 0.75, lastGap: 1.05, alone: 1.5, rest: 0.4 };
const PIECES = { last: 2.1, rest: 0.65 };

const LIES = { empty: 0.4, voted: 0.95, manyVoted: 0.75, many: 6, beforeLast: 0.5, rest: 0.2 };

/** When the wrong platforms among the `count` of a choice fall, one by one, and when everyone knows the right one, in seconds after the first tremor. The last one takes its time. */
export const platformFalls = (count: number) => {
  const { gap, lastGap, alone, rest } = PLATFORMS;
  const early = Array.from({ length: Math.max(0, count - 2) }, (_, rank) => FIRST + rank * gap);
  const before = early.at(-1);
  const last = before === undefined ? alone : before + lastGap;

  return { falls: [...early, last], toldAt: last + rest };
};

/** When everyone knows who is right once pieces of the ruler or blocks fall, in seconds after the first tremor: always the same, so it says nothing about the answers. */
export const PIECES_TOLD_AT = PIECES.last + PIECES.rest;

/** When `count` pieces of the ruler or blocks fall, one by one. The gaps grow, but the last one always falls at the same time. */
export const pieceFalls = (count: number) =>
  Array.from({ length: count }, (_, rank) => {
    const progress = count === 1 ? 1 : rank / (count - 1);

    return FIRST + (PIECES.last - FIRST) * progress ** 1.25;
  });

/**
 * When the lies of a bluff fall, one by one, and when everyone knows the truth, in seconds after the
 * first tremor. `votes` has how many players each one trapped, in the order they fall. What follows
 * a fall is the time to read it, so it says nothing about the next one. `toldAt` is the same in any
 * order: the server, which cuts the step there, does not know the order of the stage.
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
