import type { RoundOf, TvPlayer } from '@/features/game/lib/round-view';
import { START_FALLS_AT, type lieOrder } from '@/features/stage/lib/fall/order';
import { keepApart } from '@/features/stage/lib/keep-apart';
import { homeOf, NAME_WIDTH } from '@/features/stage/lib/layout';
import type { PartOf } from '@/features/stage/lib/sets/set';

import { blocksOf, labelsOn, spotOn } from './blocks';

const IN_FRONT = { z: -1, gap: NAME_WIDTH };

const placesOf = (players: TvPlayer[], { choices }: RoundOf<'bluff'>) => {
  const blocks = blocksOf(choices.length);
  const fastestFirst = players.toSorted((a, b) => a.faster - b.faster);

  return players.map(player => {
    const block = typeof player.answer === 'number' ? blocks[player.answer] : undefined;
    const voters = fastestFirst.filter(({ answer }) => answer === player.answer);

    return block && { block, rank: voters.indexOf(player), count: voters.length };
  });
};

/** The part of each player on the blocks of a bluff. All those who fall come back up in one row, in front of the boards that stay in the air. */
export const playOnProposals = (
  players: TvPlayer[],
  round: RoundOf<'bluff'>,
  { falls, toldAt }: ReturnType<typeof lieOrder>,
) => {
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

  const partOf: PartOf = index => {
    const part = parts[index];
    const x = part === undefined ? undefined : xs[fallen.indexOf(part)];

    return {
      ...part,
      ...(x !== undefined && { afloat: [x, IN_FRONT.z] }),
    };
  };

  return partOf;
};

export const labelsOnProposals = (players: TvPlayer[], round: RoundOf<'bluff'>) => {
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
