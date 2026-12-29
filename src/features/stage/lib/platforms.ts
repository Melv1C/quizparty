import { spread } from './layout';

/** The ball pit under the platforms: how deep it lies, and the wall behind it. */
export const PIT = { depth: 6, back: -19 };

/** The platforms of the choices, and the blocks of the podium. */
export const PLATFORM = { size: [6, 6] satisfies [x: number, z: number], gap: 6.6, z: -6 };

/** How the platforms and the ruler are built: how thick they are, how far their cream inlay is from the edge, and how much narrower the tower below is. */
export const SLAB = { thickness: 2, inlay: 0.35, tower: 0.86 };

export const PLATFORM_FRONT = PLATFORM.z + PLATFORM.size[1] / 2;

export const platformX = (choice: number, count: number) => spread(choice, count, PLATFORM.gap);
