type Point = [x: number, z: number];

/** The x of an item in a centred row, in rows of `perRow`. */
export const spread = (index: number, perRow: number, gap: number) =>
  ((index % perRow) - (perRow - 1) / 2) * gap;

/** Where a character waits at the start of a round. */
export const homeOf = (index: number) =>
  [spread(index, 6, 2.2), 5.7 - Math.floor(index / 6) * 2.8] satisfies Point;

/** More players than this stand closer together, and what floats above them is smaller. */
export const isCrowd = (count: number) => count > 6;

/** The ball pit under the platforms: how deep it lies, and the wall behind it. */
export const PIT = { depth: 6, back: -19 };

/** The platforms of the choices, and the blocks of the podium. */
export const PLATFORM = { size: [6, 6] satisfies Point, gap: 6.6, z: -6 };

/** The x of the platform of a choice, among the `count` choices of its question. */
export const platformX = (choice: number, count: number) => spread(choice, count, PLATFORM.gap);
