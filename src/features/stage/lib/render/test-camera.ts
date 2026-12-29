import { PerspectiveCamera, Vector3 } from 'three';

import { shotAt, type Scene } from '@/features/stage/lib/camera';
import { FIELD_OF_VIEW } from '@/features/stage/lib/framing';

export const SCREEN = { width: 1920, height: 1080 };

/** The camera once it has reached its shot. */
export const cameraOn = (scene: Scene, aspect = SCREEN.width / SCREEN.height) => {
  const shot = shotAt(scene, 5, aspect);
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
