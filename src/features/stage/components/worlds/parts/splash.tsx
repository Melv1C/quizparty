import { useFrame } from '@react-three/fiber';
import { use, useRef } from 'react';
import { Matrix4, type InstancedMesh } from 'three';

import { FallsContext } from '@/features/stage/lib/fall/falls';
import type { Part } from '@/features/stage/lib/motion';
import { scatter } from '@/features/stage/lib/scatter';
import { splashOf, somewhere } from '@/features/stage/lib/surface';
import { useStepClock } from '@/features/stage/lib/use-step-clock';

const DROPS = Array.from({ length: 90 }, (_, index) => ({
  spot: somewhere(index + 0.5),
  bounce: 0.5 + scatter(index + 0.9),
  size: 0.25 + scatter(index + 0.1) * 0.6,
}));

const matrix = new Matrix4();

/** The drops that jump when the wrong platforms land in the lava or the water. */
export function Splash({
  step,
  colour,
  glow,
}: {
  step: Part['step'];
  colour: string;
  /** The light they give by themselves */
  glow: string;
}) {
  const dropsRef = useRef<InstancedMesh>(null);
  const falls = use(FallsContext);
  const secondsAt = useStepClock(step);

  useFrame(({ clock }) => {
    const splash = step === 'reveal' ? splashOf(secondsAt(clock.elapsedTime), falls) : 0;

    if (dropsRef.current === null) {
      return;
    }

    dropsRef.current.visible = splash > 0;

    if (splash === 0) {
      return;
    }

    for (const [index, { spot, bounce, size }] of DROPS.entries()) {
      const [x, y, z] = spot;

      matrix.makeScale(size, size, size).setPosition(x, y - size + splash * bounce, z);

      dropsRef.current.setMatrixAt(index, matrix);
    }

    dropsRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh
      ref={dropsRef}
      args={[undefined, undefined, DROPS.length]}
      frustumCulled={false}
      visible={false}
    >
      <sphereGeometry args={[1, 12, 8]} />
      <meshLambertMaterial color={colour} emissive={glow} emissiveIntensity={0.4} />
    </instancedMesh>
  );
}
