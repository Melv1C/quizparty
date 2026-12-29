import type { Hole } from './fall/hole';
import type { Piece } from './ruler/break-ruler';

export type Point = [x: number, z: number];

/** Where a character plays this round, and what happens to it. */
export interface Part {
  /** The `reveal` begins with the first tremor, and lasts until the next question */
  step: 'lobby' | 'question' | 'run' | 'reveal' | 'podium';
  home: Point;
  /** The height of the ground at home */
  ground?: number;
  /** The seconds before it drops from the sky */
  delay?: number;
  target: Point;
  /** The height of the target */
  rise?: number;
  /** When it starts to run, from 0 for the first one to 1 for the last one */
  turn?: number;
  /** Where the run ended, when the reveal moves the target */
  runEnd?: Point;
  outcome: 'wins' | 'stays' | 'falls';
  /** When the reveal makes them fall or jump for joy, in seconds after the first tremor */
  actsAt?: number;
  /** When they come back up after a fall */
  risesAt?: number;
  /** What they slide off when they fall from the ruler */
  piece?: Piece | undefined;
  /** Where they come back up after a fall, when it is not the target */
  afloat?: Point;
  /** Their place around the black hole that they fall into, `share` of the way round it */
  orbit?: { hole: Hole; share: number } | undefined;
  /** The height of their feet when they float at the bottom of the world */
  surface: number;
  /** Whether their hands hold a sign over their head */
  isHolding?: boolean;
}
