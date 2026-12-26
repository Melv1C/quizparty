import type { RoundView } from '@/features/game/lib/round-view';

const FIRST = 0.8;

const PLATFORMS = { gap: 0.75, lastGap: 1.05, alone: 1.5, rest: 0.4 };
const PIECES = { last: 2.1, rest: 0.65 };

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

/** When everyone knows who is right, in seconds after the first tremor. It says nothing about the answers. */
export const toldAt = (
  question:
    | Pick<Extract<RoundView, { type: 'choice' }>, 'type' | 'choices'>
    | { type: 'number' | 'text' },
) =>
  question.type === 'choice'
    ? Math.max(...platformFalls(question.choices.length)) + PLATFORMS.rest
    : PIECES.last + PIECES.rest;
