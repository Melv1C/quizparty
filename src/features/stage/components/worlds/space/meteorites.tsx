import { useFrame } from '@react-three/fiber';
import { use, useLayoutEffect, useRef } from 'react';
import { Color, Euler, Matrix4, Vector3, type InstancedMesh } from 'three';

import { BELOW_ORBIT, HoleContext } from '@/features/stage/lib/fall/hole';
import { scatter } from '@/features/stage/lib/scatter';

const ROCKS = Array.from({ length: 30 }, (_, index) => ({
  far: 13 + scatter(index + 0.35) * 14,
  start: scatter(index + 0.7) * 2 * Math.PI,
  height: BELOW_ORBIT.y + 0.8 + scatter(index + 0.6) * 1.4,
  size: 0.3 + scatter(index + 0.55) * 0.6,
  spin: scatter(index + 0.2) - 0.5,
  colour: new Color('#8d83bd').lerp(new Color('#cdc5ee'), scatter(index + 0.1)),
}));

const FLATNESS = 0.62;
const TURN_SECONDS = 70;

const matrix = new Matrix4();
const tilt = new Euler();
const scale = new Vector3();

/** Rocks that the black hole keeps on its disc, the nearest ones faster. */
export function Meteorites() {
  const hole = use(HoleContext);
  const rocksRef = useRef<InstancedMesh>(null);

  useLayoutEffect(() => {
    for (const [index, { colour }] of ROCKS.entries()) {
      rocksRef.current?.setColorAt(index, colour);
    }
  }, []);

  useFrame(({ clock }) => {
    if (rocksRef.current === null) {
      return;
    }

    for (const [index, { far, start, height, size, spin }] of ROCKS.entries()) {
      const turns = (clock.elapsedTime / TURN_SECONDS) * (20 / far) ** 1.5;
      const angle = start + turns * 2 * Math.PI;

      matrix
        .makeRotationFromEuler(tilt.set(clock.elapsedTime * spin, start, clock.elapsedTime * spin))
        .scale(scale.setScalar(size))
        .setPosition(
          far * Math.cos(angle),
          height,
          (hole?.z ?? 0) + BELOW_ORBIT.z + far * FLATNESS * Math.sin(angle),
        );

      rocksRef.current.setMatrixAt(index, matrix);
    }

    rocksRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={rocksRef} args={[undefined, undefined, ROCKS.length]} frustumCulled={false}>
      <dodecahedronGeometry args={[1]} />
      <meshLambertMaterial />
    </instancedMesh>
  );
}
