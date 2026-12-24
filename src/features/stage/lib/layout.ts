/** The colour of the block of the right answer. */
export const SAFE_COLOUR = '#5fd08a';

/** The x of an item in a centred row, in rows of `perRow`. */
export const spread = (index: number, perRow: number, gap: number) =>
  ((index % perRow) - (perRow - 1) / 2) * gap;

/** Where a character waits at the start of a round. */
export const homeOf = (index: number) =>
  [spread(index, 6, 2.2), 4.8 - Math.floor(index / 6) * 2.8] satisfies [number, number];
