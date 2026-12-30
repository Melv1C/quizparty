import { MathUtils, type Object3D } from 'three';

import { SURFACE } from '@/features/stage/lib/worlds/surface';

/** The black hole of a world without a ground. */
export interface Hole {
  /** The middle of the orbit of those who fall */
  z: number;
}

/** Where the hole is from the middle of the orbit: low, and further back so that the camera, high above, sees it there. */
export const BELOW_ORBIT = { y: SURFACE - 1.4, z: -3.4 };

const CLEARANCE = 2.9;

/** The hole of a set is just in front of what may still stand, which would hide the back of the orbit. */
export const holeOf = ({ front }: { front: number }) => ({ z: CLEARANCE + front }) satisfies Hole;

const PLATFORM_TURN = 4.2;

/** Swirls a thing that stood `from` there down into the hole, from the start of its fall, at 0, to its end, at 1. */
export const pullAway = (
  thing: Object3D,
  {
    from: [x, y, z],
    hole,
    progress,
  }: { from: [number, number, number]; hole: Hole; progress: number },
) => {
  const gone = MathUtils.clamp(progress, 0, 1);
  const pull = MathUtils.smoothstep(gone, 0.15, 1);
  const centre = hole.z + BELOW_ORBIT.z;
  const angle = Math.atan2(z - centre, x) + PLATFORM_TURN * pull ** 2;
  const reach = Math.hypot(x, z - centre) * (1 - pull);

  thing.position.set(
    reach * Math.cos(angle),
    MathUtils.lerp(y, BELOW_ORBIT.y, MathUtils.smoothstep(gone, 0, 0.75)),
    centre + reach * Math.sin(angle),
  );

  thing.rotation.set(1.4 * gone, -PLATFORM_TURN * pull, 0);

  thing.scale.setScalar(1 - gone ** 2);

  thing.visible = gone < 1;
};
