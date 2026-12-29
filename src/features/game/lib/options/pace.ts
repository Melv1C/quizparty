import type { TYPES } from '@/features/game/lib/options/themes-and-types';

/** How long the players have to answer, from the shortest time to the longest. */
export const PACES = ['fast', 'normal', 'relaxed'] as const;

export type Pace = (typeof PACES)[number];

/** The time to answer each type of question, in milliseconds. A bluff gives its own to write, then the one to `vote`. */
export const TIMES: Record<Pace, Record<(typeof TYPES)[number] | 'vote', number>> = {
  fast: { choice: 10_000, number: 20_000, text: 20_000, bluff: 30_000, vote: 20_000 },
  normal: { choice: 20_000, number: 30_000, text: 30_000, bluff: 45_000, vote: 30_000 },
  relaxed: { choice: 30_000, number: 45_000, text: 45_000, bluff: 60_000, vote: 45_000 },
};
