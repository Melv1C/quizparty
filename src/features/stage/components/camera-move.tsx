import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import { MathUtils, Vector3 } from 'three';

import { shotAt, type Scene } from '@/features/stage/lib/camera';
import { shakeOf } from '@/features/stage/lib/surface';
import { useStepClock } from '@/features/stage/lib/use-step-clock';

const SPEED = 2.6;
const MAX_DELTA = 0.1;

/** Leads the eye: the camera glides to the shot of the moment, and shakes when the towers land. */
export function CameraMove({ scene }: { scene: Scene }) {
  const positionRef = useRef<Vector3>(null);
  const targetRef = useRef(new Vector3());
  const secondsAt = useStepClock(scene.step);

  useFrame(({ camera, clock, size }, delta) => {
    const seconds = secondsAt(clock.elapsedTime);
    const shot = shotAt(scene, seconds, size.width / size.height);
    const wanted = { position: new Vector3(...shot.camera), target: new Vector3(...shot.target) };

    if (positionRef.current === null) {
      positionRef.current = wanted.position.clone();

      targetRef.current.copy(wanted.target);
    }

    const pull = MathUtils.damp(0, 1, SPEED, Math.min(delta, MAX_DELTA));

    positionRef.current.lerp(wanted.position, pull);

    camera.position.copy(positionRef.current);

    camera.position.y += scene.step === 'reveal' ? shakeOf(seconds) : 0;

    camera.lookAt(targetRef.current.lerp(wanted.target, pull));
  });

  return null;
}
