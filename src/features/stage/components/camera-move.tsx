import { useFrame } from '@react-three/fiber';
import { use, useRef } from 'react';
import { MathUtils, Vector3 } from 'three';

import type { Step } from '@/features/game/lib/steps/steps';
import { shotOf } from '@/features/stage/lib/camera';
import { SetContext } from '@/features/stage/lib/set-context';
import type { Frame, SetPlan } from '@/features/stage/lib/sets/set';
import { useClock, useStepClock } from '@/features/stage/lib/use-clock';
import { shakeOf } from '@/features/stage/lib/worlds/surface';

const SPEED = 2.6;
const MAX_DELTA = 0.1;

export function CameraMove({
  roundStep,
  shotAt,
  frame,
}: {
  roundStep: Step | null;
  shotAt: SetPlan['shotAt'];
  frame: Frame | null;
}) {
  const positionRef = useRef<Vector3>(null);
  const targetRef = useRef(new Vector3());
  const { step, falls, hole } = use(SetContext);
  const secondsAt = useClock(roundStep ?? 'lobby');
  const stepSecondsAt = useStepClock();

  useFrame(({ camera, clock, size }, delta) => {
    const shot = shotOf({ shotAt, frame }, secondsAt(clock.elapsedTime), size.width / size.height);

    const wanted = { position: new Vector3(...shot.camera), target: new Vector3(...shot.target) };

    if (positionRef.current === null) {
      positionRef.current = wanted.position.clone();

      targetRef.current.copy(wanted.target);
    }

    const pull = MathUtils.damp(0, 1, SPEED, Math.min(delta, MAX_DELTA));

    positionRef.current.lerp(wanted.position, pull);

    camera.position.copy(positionRef.current);

    const stepSeconds = stepSecondsAt(clock.elapsedTime);

    camera.position.y += step === 'reveal' && hole === null ? shakeOf(stepSeconds, falls) : 0;

    camera.lookAt(targetRef.current.lerp(wanted.target, pull));
  });

  return null;
}
