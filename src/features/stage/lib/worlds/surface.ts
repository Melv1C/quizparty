import { PIT } from '@/features/stage/lib/platforms';
import { scatter } from '@/features/stage/lib/scatter';

/** The height of the lava or the water at the bottom of a world. */
export const SURFACE = -PIT.depth + 0.4;

/** A place on that surface, always the same for the same seed. */
export const somewhere = (seed: number) =>
  [(scatter(seed) - 0.5) * 48, SURFACE, PIT.back + 1 + scatter(seed + 0.4) * 30] satisfies [
    number,
    number,
    number,
  ];

/** From when a platform begins to fall to when it lands on that surface. */
export const LANDING_SECONDS = 0.55;
const SPLASH_SECONDS = 1.3;
const SPLASH_HEIGHT = 3;

/** How high the balls jump, when platforms began to fall into them at each of these times. */
export const splashOf = (seconds: number, falls: number[]) =>
  Math.max(
    0,
    ...falls.map(fall => {
      const progress = (seconds - fall - LANDING_SECONDS) / SPLASH_SECONDS;

      return progress < 1 ? SPLASH_HEIGHT * 4 * progress * (1 - progress) : 0;
    }),
  );

/** How far the camera shakes when platforms that began to fall at each of these times land. */
export const shakeOf = (seconds: number, falls: number[]) => {
  let shake = 0;

  for (const fall of falls) {
    const landed = Math.max(0, seconds - fall - LANDING_SECONDS);

    shake += Math.sin(landed * 45) * 0.22 * Math.exp(-landed * 5);
  }

  return shake;
};
