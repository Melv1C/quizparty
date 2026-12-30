import type { Hole } from '@/features/stage/lib/fall/hole';
import type { Part } from '@/features/stage/lib/part';

export type Vector = [x: number, y: number, z: number];

export interface Shot {
  camera: Vector;
  target: Vector;
}

/** What must stay in view, and the part of the screen it has: each side goes from -1 to 1. */
export interface Frame {
  points: Vector[];
  space: { left: number; right: number; bottom: number; top: number };
  /** When the camera leaves the usual shot for this frame, in seconds after the step began */
  from: number;
}

/** The world and the screen that show a set. */
export interface View {
  /** The height of the feet of those who fell */
  float: number;
  /** What they go round, in a world without a ground */
  hole: Hole | null;
  /** On the TV, which writes over the scene */
  isUnderTexts: boolean;
}

/** What each player does on a set, by index. */
export type PartOf = (index: number) => Partial<Part>;

// WARNING: no set may import three, even through another module: the phones hear when things fall, without the 3D
/** What the stage must know of a moment of the game: each kind of round has its own set. */
export interface SetPlan {
  /** When each platform, piece or block falls, in seconds after the first tremor */
  falls: number[];
  /** Where the right answer is, when it is known and has one place */
  focus: { x: number; z: number } | null;
  /** The z of the front of what may still stand at the end */
  front: number;
  /** Whether it needs the room at the sides of the world */
  isWide: boolean;
  partOf: PartOf;
  /** What the camera must fit in, if the usual shot would not do */
  frameOf: (view: View) => Frame | null;
  /** The usual shot, `seconds` after the step began */
  shotAt: (seconds: number) => Shot;
}
