/** Just over a name. */
export const GAIN_HEIGHT = 3.28;

const DELAY = 0.3;

const POP_SECONDS = 0.35;

/** The size of the points above a character, `seconds` after they won them: once everyone knows who is right, or when the captain accepts an answer. */
export const popOf = (seconds: number) => {
  const progress = Math.min(1, (seconds - DELAY) / POP_SECONDS);

  return progress > 0 ? progress + Math.sin(progress * Math.PI) * 0.4 : 0;
};
