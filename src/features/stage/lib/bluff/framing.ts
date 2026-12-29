import type { RoundView, TvPlayer } from '@/features/game/lib/round-view';
import type { Hole } from '@/features/stage/lib/fall/hole';
import { orbitPlaces } from '@/features/stage/lib/fall/orbit';
import type { Frame } from '@/features/stage/lib/framing';
import { homeOf } from '@/features/stage/lib/layout';

import { blocksOf, type Block } from './blocks';
import { playOnProposals } from './parts';

type Vector = Frame['points'][number];

const HEAD = 3.3;
const GAIN = 1.4;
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

/** What must stay in view on a bluff: every block, the same from the run to the last fall, then every board and those who fell. Null while the players write. */
export const pointsOfBluff = (
  players: TvPlayer[],
  round: Extract<RoundView, { type: 'bluff' }>,
  { float, hole }: { float: number; hole: Hole | null },
) => {
  const { step, choices, rightAnswer } = round;
  const blocks = blocksOf(choices.length);

  if (blocks.length === 0) {
    return null;
  }

  if (step === 'vote') {
    return [
      ...blocks.flatMap(block => around(block, 0)),
      ...players.flatMap((_, index) => {
        const [x, z] = homeOf(index);

        return bodyAt([x, 0, z], 0, HEAD);
      }),
    ];
  }

  if (step === 'run' || step === 'fall') {
    return blocks.flatMap(block => around(block, HEAD));
  }

  const partOf = playOnProposals(players, round);

  const fallen = players.flatMap((_, index) => {
    const { afloat } = partOf(index);

    return afloat === undefined ? [] : [[afloat[0], float, afloat[1]] satisfies Vector];
  });

  const places = hole === null || fallen.length === 0 ? fallen : orbitPlaces(hole, float);

  return [
    ...blocks.flatMap((block, index) => {
      if (index === rightAnswer) {
        return around(block, HEAD + GAIN);
      }

      return step === 'ranking' ? [] : around(block, 0);
    }),
    ...places.flatMap(place => bodyAt(place, 0, HEAD + GAIN)),
  ];
};
