import { useFrame } from '@react-three/fiber';
import { use, useRef } from 'react';
import { MathUtils, type Mesh, type MeshBasicMaterial } from 'three';

import { AMBIENCES, WorldContext } from '@/features/stage/lib/ambience';
import type { Part } from '@/features/stage/lib/motion';
import { collarOf } from '@/features/stage/lib/render/soft';
import { LANDING_SECONDS, SURFACE } from '@/features/stage/lib/surface';
import { useStepClock } from '@/features/stage/lib/use-step-clock';

const THICKNESS = 0.3;
const WAVE = { seconds: 1.1, reach: 2 };
const OPACITY = 0.85;

/** The foam at the foot of a tower that stands in water or lava, which spreads in a wave when the tower lands in it. */
export function Foam({
  step,
  fallsAt,
  position: [x, z],
  size: [width, depth],
  turn = 0,
}: {
  step: Part['step'];
  /** In seconds after the first tremor: null when it is safe */
  fallsAt: number | null;
  position: [x: number, z: number];
  size: [width: number, depth: number];
  turn?: number;
}) {
  const { foam } = AMBIENCES[use(WorldContext)];
  const meshRef = useRef<Mesh>(null);
  const materialRef = useRef<MeshBasicMaterial>(null);
  const secondsAt = useStepClock(step);

  useFrame(({ clock }, delta) => {
    if (meshRef.current === null || materialRef.current === null) {
      return;
    }

    const late =
      step === 'reveal' && fallsAt !== null
        ? secondsAt(clock.elapsedTime) - fallsAt - LANDING_SECONDS
        : 0;

    const wave = Math.min(1, Math.max(0, late / WAVE.seconds));
    const reach = Math.sin(clock.elapsedTime * 1.8 + x) * 0.05 + wave * WAVE.reach;

    meshRef.current.scale.set(1 + (2 * reach) / width, 1, 1 + (2 * reach) / depth);

    meshRef.current.visible = wave < 1;

    materialRef.current.opacity = MathUtils.damp(
      materialRef.current.opacity,
      OPACITY * (1 - wave),
      8,
      delta,
    );
  });

  return (
    foam !== null && (
      <mesh
        ref={meshRef}
        position={[x, SURFACE + 0.04, z]}
        rotation-y={turn}
        renderOrder={-1}
        geometry={collarOf(width, depth, THICKNESS)}
      >
        <meshBasicMaterial
          ref={materialRef}
          color={foam}
          transparent
          opacity={0}
          depthWrite={false}
        />
      </mesh>
    )
  );
}
