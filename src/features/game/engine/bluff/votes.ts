import type { Round } from '@/features/game/engine/game';
import { votesOn } from '@/features/game/lib/bluff/lies';
import { lieFalls } from '@/features/game/lib/fall/times';

import { ownLieOf } from './lies';

/** How long the lies take to fall, in seconds. */
export const lieFallTime = ({ proposals, answers }: Round) => {
  const votes = votesOn(
    proposals.length,
    [...answers.values()].map(vote => vote?.value ?? null),
  );

  return lieFalls(votes.filter((_, index) => !proposals[index]?.isTrue)).toldAt;
};

/** How many players voted for the lie of this one. */
export const trappedBy = (round: Round, secret: string) => {
  const ownLie = ownLieOf(round, secret);

  return ownLie === null
    ? 0
    : [...round.answers.values()].filter(vote => vote?.value === ownLie).length;
};
