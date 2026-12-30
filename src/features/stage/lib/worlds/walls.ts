import { PIT } from '@/features/stage/lib/platforms';

const FOOT = -PIT.depth - 2;
const FRONT = 14;

/** The usual height of the walls of a world, how long its sides are, and where they stand. */
export const WALL = { height: 16, side: 27, length: FRONT - PIT.back };

export const wallTopOf = (height: number) => FOOT + height;
