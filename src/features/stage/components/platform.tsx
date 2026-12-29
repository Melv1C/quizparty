import { useFrame } from '@react-three/fiber';
import { use, useRef, type ReactNode } from 'react';
import type { Group } from 'three';

import { pullAway } from '@/features/stage/lib/fall/hole';
import { fallOf, RISE_DELAY } from '@/features/stage/lib/fall/plunge';
import { quakeOf } from '@/features/stage/lib/fall/shake';
import { roundedBox } from '@/features/stage/lib/geometry';
import { PIT, SLAB } from '@/features/stage/lib/platforms';
import { SetContext } from '@/features/stage/lib/set-context';
import { useFallClock, useStepClock } from '@/features/stage/lib/use-clock';
import { AmbienceContext } from '@/features/stage/lib/worlds/ambience';
import { PAINT } from '@/lib/paint';

import { Foam } from './ground/foam';
import { Bulbs } from './lights/bulbs';

const { thickness: TOP, inlay: INLAY } = SLAB;
const TOWER = { scale: SLAB.tower, turn: 0.12 };

export function Platform({
  fallsAt,
  steadyAt = 0,
  position: [x, z],
  size: [width, depth],
  top = 0,
  hasBulbs = true,
  colour,
  children,
}: {
  /** In seconds after the first tremor: null when it is safe */
  fallsAt: number | null;
  /** When a safe one stops shaking */
  steadyAt?: number;
  position: [x: number, z: number];
  size: [width: number, depth: number];
  /** The height of its top, for a tower that stands taller than the others */
  top?: number;
  hasBulbs?: boolean;
  colour: string;
  /** What hangs on it, and falls with it */
  children?: ReactNode;
}) {
  const { tower } = use(AmbienceContext);
  const { step, hole } = use(SetContext);
  const baseHeight = top + PIT.depth - TOP;
  const groupRef = useRef<Group>(null);
  const secondsAt = useStepClock();
  const lateAt = useFallClock(fallsAt);

  useFrame(({ clock }) => {
    const late = Math.max(0, lateAt(clock.elapsedTime));

    if (hole !== null && late > 0 && groupRef.current !== null) {
      pullAway(groupRef.current, { from: [x, top, z], hole, progress: late / RISE_DELAY });

      return;
    }

    groupRef.current?.position.set(
      x + quakeOf(step, secondsAt(clock.elapsedTime), fallsAt ?? steadyAt),
      top - fallOf(late),
      z,
    );

    groupRef.current?.rotation.set(late * 0.5, 0, late * 0.3);
  });

  return (
    <>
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
        {tower !== null && (
          <mesh
            receiveShadow
            position-y={-TOP - baseHeight / 2}
            rotation-y={TOWER.turn}
            geometry={roundedBox([width * TOWER.scale, baseHeight, depth * TOWER.scale])}
          >
            <meshLambertMaterial vertexColors color={tower} />
          </mesh>
        )}
        {hasBulbs && (
          <group position-y={0.02}>
            <Bulbs size={[width - INLAY, depth - INLAY]} />
          </group>
        )}
        {children}
      </group>
      <Foam
        fallsAt={fallsAt}
        position={[x, z]}
        size={[width * TOWER.scale, depth * TOWER.scale]}
        turn={TOWER.turn}
      />
    </>
  );
}
