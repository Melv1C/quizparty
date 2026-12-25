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
