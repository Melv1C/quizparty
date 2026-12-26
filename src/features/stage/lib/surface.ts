import { PIT } from './layout';
import { scatter } from './scatter';

/** The height of the lava or the water at the bottom of a world. */
export const SURFACE = -PIT.depth + 0.4;

/** A place on that surface, always the same for the same seed. */
export const somewhere = (seed: number) =>
  [(scatter(seed) - 0.5) * 48, SURFACE, PIT.back + 1 + scatter(seed + 0.4) * 30] satisfies [
    number,
    number,
    number,
  ];

const LANDING_SECONDS = 0.55;
const SPLASH_SECONDS = 1.3;
const SPLASH_HEIGHT = 5;

/** How high the balls jump, `seconds` after the platforms began to fall into them. */
export const splashOf = (seconds: number) => {
  const progress = (seconds - LANDING_SECONDS) / SPLASH_SECONDS;

  return progress > 0 && progress < 1 ? SPLASH_HEIGHT * 4 * progress * (1 - progress) : 0;
};

/** How far the camera shakes when the platforms land, `seconds` after they began to fall. */
export const shakeOf = (seconds: number) => {
  const landed = seconds - LANDING_SECONDS;

  return landed > 0 ? Math.sin(landed * 45) * 0.35 * Math.exp(-landed * 5) : 0;
};
