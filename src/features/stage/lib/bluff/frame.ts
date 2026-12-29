import type { RoundOf, TvPlayer } from '@/features/game/lib/round-view';
import { isSuspense } from '@/features/game/lib/steps/steps';
import { orbitPlaces } from '@/features/stage/lib/fall/orbit';
import { GAIN_HEIGHT, GAIN_ROOM } from '@/features/stage/lib/gain';
import { homeOf } from '@/features/stage/lib/layout';
import type { PartOf, Vector, View } from '@/features/stage/lib/sets/set';

import { LIFT, type Block } from './blocks';

const HEAD = 3.3;
const GAIN_TOP = GAIN_HEIGHT + LIFT + GAIN_ROOM;
const BOARD_FOOT = 3.4;
const SIDE = 0.5;

const around = ({ x, z, top, size: [width, depth] }: Block, height: number) =>
  [-1, 1].flatMap(side => {
    const edge = x + side * (width / 2 + SIDE);

    return [
      [edge, top - BOARD_FOOT, z + depth / 2],
      [edge, top + height, z],
    ] satisfies Vector[];
  });

const bodyAt = ([x, y, z]: Vector, low: number, high: number) =>
  [-0.9, 0.9].flatMap(
    side =>
      [
        [x + side, y + low, z],
        [x + side, y + high, z],
      ] satisfies Vector[],
  );

/** What must stay in view on a bluff: every block, the same from the run to the last fall, then every board and those who fell. */
export const pointsOfBluff = (
  players: TvPlayer[],
  { step, rightAnswer }: RoundOf<'bluff'>,
  { blocks, partOf, view: { float, hole } }: { blocks: Block[]; partOf: PartOf; view: View },
) => {
  if (step === 'vote') {
    return [
      ...blocks.flatMap(block => around(block, 0)),
      ...players.flatMap((_, index) => {
        const [x, z] = homeOf(index);

        return bodyAt([x, 0, z], 0, HEAD);
      }),
    ];
  }

  if (isSuspense({ step })) {
    return blocks.flatMap(block => around(block, HEAD));
  }

  const fallen = players.flatMap((_, index) => {
    const { afloat } = partOf(index);

    return afloat === undefined ? [] : [[afloat[0], float, afloat[1]] satisfies Vector];
  });

  const places = hole === null || fallen.length === 0 ? fallen : orbitPlaces(hole, float);

  return [
    ...blocks.flatMap((block, index) => {
      if (index === rightAnswer) {
        return around(block, GAIN_TOP);
      }

      return step === 'ranking' ? [] : around(block, 0);
    }),
    ...places.flatMap(place => bodyAt(place, 0, GAIN_TOP)),
  ];
};
