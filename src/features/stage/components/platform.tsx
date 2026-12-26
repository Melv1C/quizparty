import { useFrame } from '@react-three/fiber';
import { use, useRef, type ReactNode } from 'react';
import type { Group } from 'three';

import { AMBIENCES, WorldContext } from '@/features/stage/lib/ambience';
import { shiverOf, trembleOf } from '@/features/stage/lib/fall/shake';
import { roundedBox } from '@/features/stage/lib/geometry';
import { PIT } from '@/features/stage/lib/layout';
import { fallOf, type Part } from '@/features/stage/lib/motion';
import { useStepClock } from '@/features/stage/lib/use-step-clock';
import { PAINT } from '@/lib/paint';

const TOP = 2;
const INLAY = 0.35;

/** A tower of toy blocks that characters stand on. At the reveal it shakes with the others, and collapses unless it is safe. */
export function Platform({
  step,
  fallsAt,
  steadyAt = 0,
  position: [x, z],
  size: [width, depth],
  top = 0,
  colour,
  children,
}: {
  step: Part['step'];
  /** In seconds after the first tremor: null when it is safe */
  fallsAt: number | null;
  /** When a safe one stops shaking */
  steadyAt?: number;
  position: [x: number, z: number];
  size: [width: number, depth: number];
  /** The height of its top, for a tower that stands taller than the others */
  top?: number;
  colour: string;
  /** What hangs on it, and falls with it */
  children?: ReactNode;
}) {
  const { tower } = AMBIENCES[use(WorldContext)];
  const baseHeight = top + PIT.depth - TOP;
  const groupRef = useRef<Group>(null);
  const secondsAt = useStepClock(step);

  useFrame(({ clock }) => {
    const seconds = secondsAt(clock.elapsedTime);
    const late = step === 'reveal' && fallsAt !== null ? Math.max(0, seconds - fallsAt) : 0;
    const isShaking = step === 'reveal' && seconds < (fallsAt ?? steadyAt);
    const tremble = step === 'run' ? trembleOf(seconds) : 0;

    groupRef.current?.position.set(
      x + (isShaking ? shiverOf(seconds) : tremble),
      top - fallOf(late),
      z,
    );

    groupRef.current?.rotation.set(late * 0.5, 0, late * 0.3);
  });

  return (
    <group ref={groupRef} position={[x, top, z]}>
      <mesh
        castShadow
        receiveShadow
        position-y={-TOP / 2 - 0.02}
        geometry={roundedBox([width, TOP, depth])}
      >
        <meshLambertMaterial color={colour} />
      </mesh>
      <mesh
        receiveShadow
        position-y={-0.1}
        geometry={roundedBox([width - 2 * INLAY, 0.2, depth - 2 * INLAY], 0.09)}
      >
        <meshLambertMaterial color={PAINT.cream} />
      </mesh>
      <mesh
        receiveShadow
        position-y={-TOP - baseHeight / 2}
        rotation-y={0.12}
        geometry={roundedBox([width * 0.86, baseHeight, depth * 0.86])}
      >
        <meshLambertMaterial color={tower} />
      </mesh>
      {children}
    </group>
  );
}
