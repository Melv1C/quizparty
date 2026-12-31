const SLOW_FRAME = 1 / 28;
const WORST_FRAME = 10;
const MOST_SLOWNESS = 20;

const CHOPPY_FRAME = 1 / 15;
const LONGEST_FRAME = 0.5;
const MOST_CHOPPY_SECONDS = 3;

const MIN_DPR = 0.7;

/** How finely the scene is drawn. */
export interface Quality {
  hasShadows: boolean;
  maxDpr: number;
}

export const FULL_QUALITY: Quality = { hasShadows: true, maxDpr: 1.5 };

export const isLightest = ({ maxDpr }: Quality) => maxDpr === MIN_DPR;

/** Without shadows first, then with fewer pixels, down to the lightest. */
export const lighterThan = (quality: Quality) => {
  if (isLightest(quality)) {
    return quality;
  }

  const { hasShadows, maxDpr } = quality;

  return { hasShadows: false, maxDpr: hasShadows ? maxDpr : Math.max(MIN_DPR, maxDpr * 0.8) };
};

const watch = (weigh: (seconds: number) => number, most: number) => {
  let total = 0;

  return (seconds: number) => {
    total = Math.max(0, total + weigh(seconds));

    const isTooMuch = total > most;

    if (isTooMuch) {
      total = 0;
    }

    return isTooMuch;
  };
};

/** Takes how long each frame lasted, and says when a slow graphics chip falls behind. */
export const watchSlowness = () =>
  watch(
    seconds => (seconds > SLOW_FRAME ? Math.min(WORST_FRAME, seconds / SLOW_FRAME) : -1),
    MOST_SLOWNESS,
  );

/** Says when the scene stays choppy: choppy frames add their seconds, smooth ones take theirs back. A single freeze counts little. */
export const watchChoppiness = () =>
  watch(seconds => {
    const counted = Math.min(LONGEST_FRAME, seconds);

    return seconds > CHOPPY_FRAME ? counted : -counted;
  }, MOST_CHOPPY_SECONDS);
