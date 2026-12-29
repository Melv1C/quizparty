import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import { Matrix4, type InstancedMesh } from 'three';

import { scatter } from '@/features/stage/lib/scatter';
import { useSplash } from '@/features/stage/lib/use-clock';
import { somewhere } from '@/features/stage/lib/worlds/surface';

const DROPS = Array.from({ length: 90 }, (_, index) => ({
  spot: somewhere(index + 0.5),
  bounce: 0.5 + scatter(index + 0.9),
  size: 0.25 + scatter(index + 0.1) * 0.6,
}));

const matrix = new Matrix4();

/** The drops that jump when the wrong platforms land in the lava or the water. */
export function Splash({
  colour,
  glow,
}: {
  colour: string;
  /** The light they give by themselves */
  glow: string;
}) {
  const dropsRef = useRef<InstancedMesh>(null);
  const splashAt = useSplash();

  useFrame(({ clock }) => {
    const splash = splashAt(clock.elapsedTime);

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
