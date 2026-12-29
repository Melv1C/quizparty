import type { RoundView, TvPlayer } from '@/features/game/lib/round-view';
import { lieOrder, START_FALLS_AT } from '@/features/stage/lib/fall/order';
import { keepApart } from '@/features/stage/lib/keep-apart';
import { homeOf } from '@/features/stage/lib/layout';
import type { Part } from '@/features/stage/lib/motion';

import { blocksOf, labelsOn, spotOn } from './blocks';

const IN_FRONT = { z: -1, gap: 2.2 };

type Bluff = Extract<RoundView, { type: 'bluff' }>;

const placesOf = (players: TvPlayer[], { choices }: Bluff) => {
  const blocks = blocksOf(choices.length);
  const fastestFirst = players.toSorted((a, b) => a.faster - b.faster);

  return players.map(player => {
    const block = typeof player.answer === 'number' ? blocks[player.answer] : undefined;
    const voters = fastestFirst.filter(({ answer }) => answer === player.answer);

    return block && { block, rank: voters.indexOf(player), count: voters.length };
  });
};

/** The part of each player on the blocks of a bluff. All those who fall come back up in one row, in front of the boards that stay in the air. */
export const playOnProposals = (players: TvPlayer[], round: Bluff) => {
  const { falls, toldAt } = lieOrder(players, round);
  const places = placesOf(players, round);

  const parts = players.map(({ answer }, index) => {
    const place = places[index];

    if (place === undefined) {
      return { target: homeOf(index), actsAt: START_FALLS_AT, outcome: 'falls' as const };
    }

    return {
      target: spotOn(place.block, place.rank, place.count),
      rise: place.block.top,
      outcome: answer === round.rightAnswer ? ('wins' as const) : ('falls' as const),
      actsAt: falls.get(Number(answer)) ?? toldAt,
    };
  });

  const fallen = parts
    .filter(({ outcome }) => outcome === 'falls')
    .toSorted((a, b) => a.target[0] - b.target[0]);

  const xs = keepApart(
    fallen.map(({ target: [x] }) => x),
    IN_FRONT.gap,
  );

  return (index: number) => {
    const part = parts[index];
    const x = part === undefined ? undefined : xs[fallen.indexOf(part)];

    return {
      ...part,
      ...(x !== undefined && { afloat: [x, IN_FRONT.z] satisfies [number, number] }),
    } satisfies Partial<Part>;
  };
};

/** Where the name and the points of each player go on a crowded block. */
export const labelsOnProposals = (players: TvPlayer[], round: Bluff) => {
  const places = placesOf(players, round);

  return (index: number) => {
    const place = places[index];

    if (place === undefined) {
      return { lift: 0 };
    }

    const { lift, room } = labelsOn(place.block, place.rank, place.count);

    return players[index]?.answer === round.rightAnswer ? { lift, room } : { lift };
  };
};
