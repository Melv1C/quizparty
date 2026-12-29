import { useFrame } from '@react-three/fiber';
import { use, useRef } from 'react';
import type { Mesh } from 'three';

import { poseOf } from '@/features/stage/lib/motion';
import type { Part } from '@/features/stage/lib/part';
import { rippleOf, SPOT } from '@/features/stage/lib/render/soft';
import { useStepClock } from '@/features/stage/lib/use-clock';
import { AmbienceContext } from '@/features/stage/lib/worlds/ambience';
import { SURFACE } from '@/features/stage/lib/worlds/surface';
import { INK } from '@/lib/paint';

const SHADOW = { radius: 0.8, reach: 1.6, leapReach: 0.5 };
const RIPPLE = rippleOf(0.55, 0.13);
const NEAR_SURFACE = 0.5;

export function Footing({ part, opacity }: { part: Part; opacity: number }) {
  const { foam } = use(AmbienceContext);
  const shadowRef = useRef<Mesh>(null);
  const rippleRef = useRef<Mesh>(null);
  const secondsAt = useStepClock();

  useFrame(({ clock }) => {
    const { act, x, y, z, ground } = poseOf(part, secondsAt(clock.elapsedTime));
    const isGrounded = act !== 'falls' && act !== 'floats' && y >= ground - 0.01;

    const spread = isGrounded
      ? Math.max(0, 1 - (y - ground) / (act === 'leaps' ? SHADOW.leapReach : SHADOW.reach))
      : 0;

    shadowRef.current?.position.set(x, ground + 0.02, z);

    shadowRef.current?.scale.setScalar(Math.max(0.001, SHADOW.radius * spread));

    if (rippleRef.current !== null) {
      const swell = 1 + Math.sin(clock.elapsedTime * 2.2 + x) * 0.06;

      rippleRef.current.position.set(x, SURFACE + 0.05, z);

      rippleRef.current.scale.set(swell, 1, swell);

      rippleRef.current.visible = Math.abs(y - part.surface) < NEAR_SURFACE;
    }
  });

  return (
    <>
      <mesh ref={shadowRef} geometry={SPOT} scale={0.001} renderOrder={-1}>
        <meshBasicMaterial
          vertexColors
          transparent
          color={INK}
          opacity={0.6 * opacity}
          depthWrite={false}
        />
      </mesh>
      {foam !== null && (
        <mesh ref={rippleRef} geometry={RIPPLE} visible={false} renderOrder={-1}>
          <meshBasicMaterial color={foam} transparent opacity={0.85 * opacity} depthWrite={false} />
        </mesh>
      )}
    </>
  );
}
