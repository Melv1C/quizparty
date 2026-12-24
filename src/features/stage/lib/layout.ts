type Point = [x: number, z: number];

/** The x of an item in a centred row, in rows of `perRow`. */
export const spread = (index: number, perRow: number, gap: number) =>
  ((index % perRow) - (perRow - 1) / 2) * gap;

/** Where a character waits at the start of a round. */
export const homeOf = (index: number) =>
  [spread(index, 6, 2.2), 5.7 - Math.floor(index / 6) * 2.8] satisfies Point;

/** The ball pit under the platforms: how deep it lies, and the wall behind it. */
export const PIT = { depth: 6, back: -19 };

/** The platforms of the choices, and the blocks of the podium. */
export const PLATFORM = { size: [6, 6] satisfies Point, gap: 6.6, z: -6 };

export const platformX = (choice: number) => spread(choice, 4, PLATFORM.gap);

const DROP_DELAY = 1.6;

/** The blocks of the podium. Their players drop from the sky one block after the other, the winner last. */
export const PODIUM = [
  { place: 1, x: 0, top: 3.6, delay: 2 * DROP_DELAY },
  { place: 2, x: -6, top: 2.2, delay: DROP_DELAY },
  { place: 3, x: 6, top: 1, delay: 0 },
];
