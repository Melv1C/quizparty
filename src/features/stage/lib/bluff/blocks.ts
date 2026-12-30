import { spread } from '@/features/stage/lib/layout';
import { PLATFORM, PLATFORM_FRONT } from '@/features/stage/lib/platforms';

/** A block of the vote of a bluff, with a proposal on its front. */
export interface Block {
  x: number;
  z: number;
  size: [width: number, depth: number];
  top: number;
}

const ONE_ROW = 4;
const ROWS = { width: 31.4, gap: 0.45, widest: 5.6, depth: 4, back: -10.4, top: 3.2 };

const rowOf = (
  count: number,
  { size, gap, z, top }: Pick<Block, 'size' | 'z' | 'top'> & { gap: number },
) =>
  Array.from(
    { length: count },
    (_, index) => ({ x: spread(index, count, size[0] + gap), z, size, top }) satisfies Block,
  );

/** The blocks of the `count` proposals of a bluff, in their order. Beyond 4, they are in two rows: the first ones at the back, higher, so that the front row does not hide them. */
export const blocksOf = (count: number) => {
  if (count <= ONE_ROW) {
    const { size, gap, z } = PLATFORM;

    return rowOf(count, { size, gap: gap - size[0], z, top: 0 });
  }

  const { width, gap, widest, depth, back, top } = ROWS;
  const behind = Math.ceil(count / 2);
  const size = [Math.min(widest, (width + gap) / behind - gap), depth] satisfies Block['size'];

  return [
    ...rowOf(behind, { size, gap, z: back, top }),
    ...rowOf(count - behind, { size, gap, z: PLATFORM_FRONT - depth / 2, top: 0 }),
  ];
};

const MOST_SPACE = 1.7;
/** How much higher the names and the points of every other one go on a crowded block. */
export const LIFT = 0.32;

const crowdOn = ({ size: [width] }: Block, count: number) => {
  const perRow = count <= 6 ? Math.min(3, count) : 4;

  return { perRow, gap: Math.min(MOST_SPACE, (width - 0.9) / Math.max(1, perRow - 1)) };
};

/** Where someone stands on a block among the `count` who picked it, the fastest at the front. */
export const spotOn = (block: Block, rank: number, count: number) => {
  const {
    x,
    z,
    size: [, depth],
  } = block;

  const { perRow, gap } = crowdOn(block, count);
  const row = Math.floor(rank / perRow);
  const rows = Math.ceil(count / perRow);
  const inRow = Math.min(perRow, count - row * perRow);
  const rowGap = Math.min(1.5, (depth - 1.2) / Math.max(1, rows - 1));

  return [
    x + spread(rank - row * perRow, inRow, gap),
    rows === 1 ? z + 0.3 : z + depth / 2 - 0.6 - row * rowGap,
  ] satisfies [x: number, z: number];
};

/** What keeps the names and the points of those on a crowded block apart: how much higher one goes, and the room for their points. */
export const labelsOn = (block: Block, rank: number, count: number) => {
  const { perRow, gap } = crowdOn(block, count);
  const isTight = gap < MOST_SPACE;

  return {
    lift: isTight && (rank % perRow) % 2 === 1 ? LIFT : 0,
    room: isTight ? gap : Infinity,
  };
};
