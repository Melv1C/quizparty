import { PerspectiveCamera, Vector3 } from 'three';

import { FIELD_OF_VIEW, shotOf } from '@/features/stage/lib/camera';
import type { SetPlan, View } from '@/features/stage/lib/sets/set';

export const SCREEN = { width: 1920, height: 1080 };

export const cameraOn = (
  { shotAt, frameOf }: Pick<SetPlan, 'shotAt' | 'frameOf'>,
  view: View,
  aspect = SCREEN.width / SCREEN.height,
) => {
  const shot = shotOf({ shotAt, frame: frameOf(view) }, 5, aspect);
  const camera = new PerspectiveCamera(FIELD_OF_VIEW, aspect);

  camera.position.set(...shot.camera);

  camera.lookAt(new Vector3(...shot.target));

  camera.updateMatrixWorld();

  return camera;
};

/** Where a point is on the TV, in pixels. */
export const onScreen = (eye: Vector3, camera: PerspectiveCamera) => {
  const { x, y } = eye.clone().project(camera);

  return { x: ((1 + x) * SCREEN.width) / 2, y: ((1 - y) * SCREEN.height) / 2 };
};
