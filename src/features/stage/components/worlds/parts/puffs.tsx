import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import { Matrix4, type InstancedMesh } from 'three';

import { scatter } from '@/features/stage/lib/scatter';

const TINY = 0.2;

const matrix = new Matrix4();

/** Little balls that swell, rise and shrink again, over and over: bubbles, sparks or smoke. */
export function Puffs({
  spots,
  size,
  rise,
  seconds,
  colour,
  isLit = false,
}: {
  spots: [x: number, y: number, z: number][];
  size: number;
  /** How high they go */
  rise: number;
  /** How long one lives */
  seconds: number;
  colour: string;
  /** Whether it follows the light of the show, and does not glow */
  isLit?: boolean;
}) {
  const puffsRef = useRef<InstancedMesh>(null);

  useFrame(({ clock }) => {
    if (puffsRef.current === null) {
      return;
    }

    for (const [index, [x, y, z]] of spots.entries()) {
      const life = (clock.elapsedTime / seconds + scatter(index)) % 1;
      const scale = Math.max(0.001, size * Math.sin(life * Math.PI));

      matrix.makeScale(scale, scale, scale).setPosition(x, y + rise * life, z);

      puffsRef.current.setMatrixAt(index, matrix);
    }

    puffsRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={puffsRef} args={[undefined, undefined, spots.length]} frustumCulled={false}>
      <sphereGeometry args={size < TINY ? [1, 6, 4] : [1, 12, 8]} />
      {isLit ? <meshLambertMaterial color={colour} /> : <meshBasicMaterial color={colour} />}
    </instancedMesh>
  );
}
