import { useFrame } from '@react-three/fiber';
import { useLayoutEffect, useRef, type ReactNode } from 'react';
import { Matrix4, Vector3, type Color, type Euler, type InstancedMesh, type Texture } from 'three';

import { useSplash } from '@/features/stage/lib/use-clock';

interface Floater {
  spot: [x: number, y: number, z: number];
  tilt: Euler;
  size: number;
  /** How much of the splash it follows */
  bounce: number;
  colour: Color;
}

const matrix = new Matrix4();
const scale = new Vector3();

export function Floaters({
  pieces,
  map = null,
  children,
}: {
  pieces: Floater[];
  map?: Texture | null;
  /** The shape of a piece */
  children: ReactNode;
}) {
  const piecesRef = useRef<InstancedMesh>(null);
  const splashAt = useSplash();

  useLayoutEffect(() => {
    for (const [index, { colour }] of pieces.entries()) {
      piecesRef.current?.setColorAt(index, colour);
    }
  }, [pieces]);

  useFrame(({ clock }) => {
    const splash = splashAt(clock.elapsedTime);

    if (piecesRef.current === null) {
      return;
    }

    for (const [index, { spot, tilt, size, bounce }] of pieces.entries()) {
      const [x, y, z] = spot;
      const bob = Math.sin(clock.elapsedTime * 1.3 + index) * 0.15;

      matrix
        .makeRotationFromEuler(tilt)
        .scale(scale.setScalar(size))
        .setPosition(x, y + bob + splash * bounce, z);

      piecesRef.current.setMatrixAt(index, matrix);
    }

    piecesRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh
      ref={piecesRef}
      args={[undefined, undefined, pieces.length]}
      frustumCulled={false}
    >
      {children}
      <meshLambertMaterial map={map} />
    </instancedMesh>
  );
}
