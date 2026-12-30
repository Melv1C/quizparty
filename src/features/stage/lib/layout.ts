/** The room that a name takes above a character. */
export const NAME_WIDTH = 2.2;

type Point = [x: number, z: number];

/** The x of an item in a centred row, in rows of `perRow`. */
export const spread = (index: number, perRow: number, gap: number) =>
  ((index % perRow) - (perRow - 1) / 2) * gap;

export const homeOf = (index: number) =>
  [spread(index, 6, NAME_WIDTH), 5.7 - Math.floor(index / 6) * 2.8] satisfies Point;

/** More players than this stand closer together, and what floats above them is smaller. */
export const isCrowd = (count: number) => count > 6;

export const START = { size: [14, 6] satisfies Point, z: 3.9 };
