/** Just over a name. */
export const GAIN_HEIGHT = 3.28;

/** The most room the points take above their lower edge. */
export const GAIN_ROOM = 0.9;

/** Where the middle and the top of the points are above their lower edge, in widths of the points. */
export const GAIN_SHAPE = { middle: 0.2, top: 0.42 };

const DELAY = 0.3;

const POP_SECONDS = 0.35;

/** The size of the points above a character, `seconds` after they won them: once everyone knows who is right, or when the captain accepts an answer. */
export const popOf = (seconds: number) => {
  const progress = Math.min(1, (seconds - DELAY) / POP_SECONDS);

  return progress > 0 ? progress + Math.sin(progress * Math.PI) * 0.4 : 0;
};
