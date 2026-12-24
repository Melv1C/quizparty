import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import type { Group } from 'three';

import { fallOf, trembleOf, type Part } from '@/features/stage/lib/motion';
import { useStepClock } from '@/features/stage/lib/use-step-clock';

import { Label } from './label';

const THICKNESS = 1.4;

/** A block that characters stand on. At the reveal it collapses, unless it is safe. */
export function Platform({
  step,
  isSafe,
  position: [x, z],
  size: [width, depth],
  colour,
  label,
}: {
  step: Part['step'];
  isSafe: boolean;
  position: [x: number, z: number];
  size: [width: number, depth: number];
  colour: string;
  label?: string;
}) {
  const groupRef = useRef<Group>(null);
  const secondsAt = useStepClock(step);

  useFrame(({ clock }) => {
    const seconds = secondsAt(clock.elapsedTime);
    const isFalling = step === 'reveal' && !isSafe;
    const tremble = step === 'run' ? trembleOf(seconds) : 0;

    groupRef.current?.position.set(x + tremble, isFalling ? -fallOf(seconds) : 0, z);

    groupRef.current?.rotation.set(isFalling ? seconds * 0.5 : 0, 0, isFalling ? seconds * 0.3 : 0);
  });

  return (
    <group ref={groupRef} position={[x, 0, z]}>
      <mesh castShadow receiveShadow position-y={-THICKNESS / 2}>
        <boxGeometry args={[width, THICKNESS, depth]} />
        <meshStandardMaterial color={colour} />
      </mesh>
      {label !== undefined && (
        <group position-z={depth / 2}>
          <Label text={label} width={width} height={-THICKNESS / 2} />
        </group>
      )}
    </group>
  );
}
