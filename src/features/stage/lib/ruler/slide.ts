import { SLAB } from '@/features/stage/lib/platforms';

import type { Piece } from './break-ruler';

const { thickness: THICKNESS } = SLAB;

/** The end of a piece that holds to the rest while it swings. */
export const hingeOf = ({ side, from, to }: Piece) => (side < 0 ? to : from);

const TILT = 0.62;
const SWING_SECONDS = 0.45;
const SLIDE_DELAY = 0.3;
const SLIDE_SPEED = 13;

/** How much a piece hangs, in radians, `late` seconds after it began to fall: it bounces once on its hinge. */
export const tiltOf = (late: number) => {
  const swing = Math.max(0, late) / SWING_SECONDS;

  return swing < 1
    ? TILT * swing ** 2
    : TILT * (1 - 0.14 * Math.exp((1 - swing) * 2) * Math.abs(Math.sin((swing - 1) * 3)));
};

/** The pose of a character who slides off a piece from `x`, `late` seconds after it began to fall. */
export const slideOff = (piece: Piece, x: number, late: number) => {
  const { side, from, to } = piece;
  const hinge = hingeOf(piece);
  const tilt = tiltOf(late);
  const sliding = Math.max(0, late - SLIDE_DELAY);
  const along = Math.abs(x - hinge) + SLIDE_SPEED * sliding ** 2;
  const beyond = Math.max(0, along - (to - from));

  return {
    x: hinge + side * (along * Math.cos(tilt) + THICKNESS * Math.sin(tilt)),
    y: THICKNESS * (Math.cos(tilt) - 1) - along * Math.sin(tilt) - beyond ** 1.5,
    lean: -sliding / 2,
    roll: side * (Math.min(0.75, sliding * 2) - tilt),
  };
};
