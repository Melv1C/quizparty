import { useFrame } from '@react-three/fiber';
import { use, useRef, type ReactNode } from 'react';
import type { Group } from 'three';

import { AMBIENCES, WorldContext } from '@/features/stage/lib/ambience';
import { roundedBox } from '@/features/stage/lib/geometry';
import { PIT } from '@/features/stage/lib/layout';
import { fallOf, trembleOf, type Part } from '@/features/stage/lib/motion';
import { useStepClock } from '@/features/stage/lib/use-step-clock';
import { PAINT } from '@/lib/paint';

const TOP = 2;
const INLAY = 0.35;

/** A tower of toy blocks that characters stand on. At the reveal it collapses, unless it is safe. */
export function Platform({
  step,
  isSafe,
  position: [x, z],
  size: [width, depth],
  top = 0,
  colour,
  children,
}: {
  step: Part['step'];
  isSafe: boolean;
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
    const isFalling = step === 'reveal' && !isSafe;
    const tremble = step === 'run' ? trembleOf(seconds) : 0;

    groupRef.current?.position.set(x + tremble, isFalling ? top - fallOf(seconds) : top, z);

    groupRef.current?.rotation.set(isFalling ? seconds * 0.5 : 0, 0, isFalling ? seconds * 0.3 : 0);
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
