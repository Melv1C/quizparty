/** Just over a name. */
export const GAIN_HEIGHT = 3.28;

/** How long the scene takes to show who is right before the points appear, in seconds. */
export const GAIN_DELAY = 1.4;

const POP_SECONDS = 0.35;

/**
 * The size of the points above a character, `seconds` after the reveal began and `secondsWithGain`
 * after these points were given: at the reveal, or later when the captain accepts an answer.
 */
export const popOf = (seconds: number, secondsWithGain: number) => {
  const progress = Math.min(1, Math.min(seconds - GAIN_DELAY, secondsWithGain) / POP_SECONDS);

  return progress > 0 ? progress + Math.sin(progress * Math.PI) * 0.4 : 0;
};
