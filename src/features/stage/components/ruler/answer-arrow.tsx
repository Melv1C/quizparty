import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import type { Group } from 'three';

import { toldAt } from '@/features/game/lib/fall/times';
import { Label } from '@/features/stage/components/label';
import { roundedBox } from '@/features/stage/lib/geometry';
import type { Part } from '@/features/stage/lib/motion';
import { ARROW, RULER } from '@/features/stage/lib/ruler';
import { useStepClock } from '@/features/stage/lib/use-step-clock';
import { PAINT } from '@/lib/paint';

const LANDS_AT = toldAt({ type: 'number' });
const SPEED = 34;
const SKY = 60;
const RING_SECONDS = 0.6;
const SIGN = { width: 6.4, height: 1.9, y: ARROW.top - 0.95 };

/** The arrow that falls from the sky onto the right answer, once the ruler has broken around it. */
export function AnswerArrow({ step, x, text }: { step: Part['step']; x: number; text: string }) {
  const arrowRef = useRef<Group>(null);
  const ringRef = useRef<Group>(null);
  const secondsAt = useStepClock(step);

  useFrame(({ clock }) => {
    const late = secondsAt(clock.elapsedTime) - LANDS_AT;
    const landed = Math.max(0, late);

    arrowRef.current?.position.setY(Math.max(0, -late * SPEED));

    arrowRef.current?.rotation.set(0, 0, Math.sin(landed * 24) * 0.16 * Math.exp(-landed * 3.5));

    const size = landed < RING_SECONDS ? Math.max(0.001, landed * 14) : 0.001;

    ringRef.current?.scale.set(size, Math.max(0.001, 1 - landed / RING_SECONDS), size);
  });

  return (
    <>
      <group ref={arrowRef} position={[x, SKY, ARROW.z]}>
        <mesh castShadow position-y={0.75} rotation-x={Math.PI}>
          <coneGeometry args={[0.8, 1.5, 24]} />
          <meshLambertMaterial color={PAINT.leaf} />
        </mesh>
        <mesh castShadow position-y={3.4}>
          <cylinderGeometry args={[0.3, 0.3, 4.2, 20]} />
          <meshLambertMaterial color={PAINT.leaf} />
        </mesh>
        <mesh castShadow position-y={SIGN.y} geometry={roundedBox([SIGN.width, SIGN.height, 0.7])}>
          <meshLambertMaterial color={PAINT.leaf} />
        </mesh>
        <group position-z={0.4}>
          <Label text={text} width={SIGN.width + 1} height={SIGN.y} />
        </group>
      </group>
      <group ref={ringRef} position={[x, 0.2, RULER.z]} scale={0.001}>
        <mesh rotation-x={Math.PI / 2}>
          <torusGeometry args={[1, 0.022, 10, 60]} />
          <meshBasicMaterial color={PAINT.cream} />
        </mesh>
      </group>
    </>
  );
}
