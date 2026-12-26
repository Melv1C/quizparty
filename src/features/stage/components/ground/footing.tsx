import { useFrame } from '@react-three/fiber';
import { use, useRef } from 'react';
import type { Mesh } from 'three';

import { AMBIENCES, WorldContext } from '@/features/stage/lib/ambience';
import { poseOf, type Part } from '@/features/stage/lib/motion';
import { rippleOf, SPOT } from '@/features/stage/lib/render/soft';
import { SURFACE } from '@/features/stage/lib/surface';
import { useStepClock } from '@/features/stage/lib/use-step-clock';
import { INK } from '@/lib/paint';

const SHADOW = { radius: 0.8, reach: 1.6, leapReach: 0.5 };
const RIPPLE = rippleOf(0.55, 0.13);
const NEAR_SURFACE = 0.5;

/** What ties a character to the ground: a soft shadow under its feet, or ripples around it when it floats. */
export function Footing({ part, opacity }: { part: Part; opacity: number }) {
  const { foam } = AMBIENCES[use(WorldContext)];
  const shadowRef = useRef<Mesh>(null);
  const rippleRef = useRef<Mesh>(null);
  const secondsAt = useStepClock(part.step);

  useFrame(({ clock }) => {
    const seconds = secondsAt(clock.elapsedTime);
    const { x, y, z, isLeaping } = poseOf(part, seconds);
    const ground = part.ground ?? 0;

    const isDropped =
      part.step === 'reveal' && part.outcome === 'falls' && seconds >= (part.actsAt ?? 0);

    const isGrounded = !isDropped && y >= ground - 0.01;

    const spread = isGrounded
      ? Math.max(0, 1 - (y - ground) / (isLeaping ? SHADOW.leapReach : SHADOW.reach))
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
