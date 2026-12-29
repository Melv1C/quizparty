import { Euler, MathUtils, Matrix4, Vector3 } from 'three';

import type { Frame, SetPlan, Shot } from './sets/set';

/** From the top of the screen to its bottom, in degrees. */
export const FIELD_OF_VIEW = 42;

const HALF_SLOPE = Math.tan(MathUtils.degToRad(FIELD_OF_VIEW / 2));
const PITCH = 0.72;
const NEAREST = 21;
const TURN_TO_SCENE = 0.35;

const reachBetween = (points: { along: number; ahead: number }[], low: number, high: number) => {
  const highest = Math.max(...points.map(({ along, ahead }) => along - high * ahead));
  const lowest = Math.min(...points.map(({ along, ahead }) => along - low * ahead));

  return {
    furthest: (lowest - highest) / (high - low),
    middleAt: (ahead: number) => (highest + high * ahead + lowest + low * ahead) / 2,
  };
};

function closestShot({ points, space }: Frame, aspect: number) {
  const [left, right] = [space.left * HALF_SLOPE * aspect, space.right * HALF_SLOPE * aspect];
  const turn = TURN_TO_SCENE * Math.atan((left + right) / 2);
  const [across, up, back] = [new Vector3(), new Vector3(), new Vector3()];

  new Matrix4()
    .makeRotationFromEuler(new Euler(-PITCH, turn, 0, 'YXZ'))
    .extractBasis(across, up, back);

  const places = points.map(point => new Vector3(...point));
  const aheadOf = (place: Vector3) => -place.dot(back);

  const horizontal = reachBetween(
    places.map(place => ({ along: place.dot(across), ahead: aheadOf(place) })),
    left,
    right,
  );

  const vertical = reachBetween(
    places.map(place => ({ along: place.dot(up), ahead: aheadOf(place) })),
    space.bottom * HALF_SLOPE,
    space.top * HALF_SLOPE,
  );

  const ahead = Math.min(
    horizontal.furthest,
    vertical.furthest,
    Math.min(...places.map(place => aheadOf(place))) - NEAREST,
  );

  const camera = new Vector3()
    .addScaledVector(across, horizontal.middleAt(ahead))
    .addScaledVector(up, vertical.middleAt(ahead))
    .addScaledVector(back, -ahead);

  return {
    camera: camera.toArray(),
    target: camera.clone().addScaledVector(back, -NEAREST).toArray(),
  } satisfies Shot;
}

/**
 * Where the camera is and what it looks at, `seconds` after the step began, on a screen of this shape.
 * When the scene has only a side of the screen, the camera turns a little to it: from too far aside,
 * the right block would hide those beside it.
 */
export const shotOf = (
  { shotAt, frame }: Pick<SetPlan, 'shotAt'> & { frame: Frame | null },
  seconds: number,
  aspect: number,
) => (frame !== null && seconds >= frame.from ? closestShot(frame, aspect) : shotAt(seconds));
