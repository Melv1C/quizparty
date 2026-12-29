import { MathUtils } from 'three';

import type { Part } from '@/features/stage/lib/part';

import { angleAt, FULL_TURN, ORBIT } from './orbit';

const DIP = 0.55;
const LEAST_TURN = Math.PI / 3;

export const SWIRL_SECONDS = 2.6;

/** The pose of someone who fell from `target` `late` seconds ago: they swirl, then go round the hole. */
export const swirlOf = (
  {
    target: [x, z],
    rise = 0,
    surface,
    orbit,
  }: Pick<Part, 'target' | 'rise' | 'surface'> & Required<Pick<Part, 'orbit'>>,
  { seconds, late }: { seconds: number; late: number },
) => {
  const { hole, share } = orbit;
  const progress = Math.min(1, late / SWIRL_SECONDS);
  const sinking = MathUtils.smoothstep(progress, 0, 0.7);
  const turning = MathUtils.smoothstep(progress, 0.25, 1);

  const from = Math.atan2(z - hole.z, x);
  const arrival = angleAt(share + (seconds - late + SWIRL_SECONDS) / ORBIT.seconds);
  const angle = angleAt(share + seconds / ORBIT.seconds);
  const turns = Math.ceil((from + LEAST_TURN - arrival) / FULL_TURN) * FULL_TURN;
  const turned = MathUtils.lerp(from, angle + turns, turning);
  const far = Math.hypot(x, z - hole.z);
  const dip = 1 - DIP * Math.sin(turning * Math.PI);
  const settled = Math.max(0, late - SWIRL_SECONDS);
  const tumble = Math.min(1, settled);

  return {
    x: MathUtils.lerp(far, ORBIT.x, turning) * dip * Math.cos(turned),
    z: hole.z + MathUtils.lerp(far, ORBIT.z, turning) * dip * Math.sin(turned),
    y: MathUtils.lerp(rise, surface, sinking) + Math.sin(settled * 1.6) * 0.18,
    lean: -0.12 * turning,
    roll: turning * FULL_TURN + tumble * Math.sin(settled * 0.9 + share * FULL_TURN) * 0.3,
    squash: 1 + 0.35 * Math.sin(progress * Math.PI),
  };
};
