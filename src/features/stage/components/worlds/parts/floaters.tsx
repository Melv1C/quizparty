import { useFrame } from '@react-three/fiber';
import { use, useLayoutEffect, useRef, type ReactNode } from 'react';
import { Matrix4, Vector3, type Color, type Euler, type InstancedMesh, type Texture } from 'three';

import { FallsContext } from '@/features/stage/lib/fall/falls';
import type { Part } from '@/features/stage/lib/motion';
import { splashOf } from '@/features/stage/lib/surface';
import { useStepClock } from '@/features/stage/lib/use-step-clock';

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

/** Pieces that float and bob, and jump when the wrong platforms land beside them. */
export function Floaters({
  step,
  pieces,
  map = null,
  children,
}: {
  step: Part['step'];
  pieces: Floater[];
  /** What is drawn on each piece */
  map?: Texture | null;
  /** The shape of a piece */
  children: ReactNode;
}) {
  const piecesRef = useRef<InstancedMesh>(null);
  const falls = use(FallsContext);
  const secondsAt = useStepClock(step);

  useLayoutEffect(() => {
    for (const [index, { colour }] of pieces.entries()) {
      piecesRef.current?.setColorAt(index, colour);
    }
  }, [pieces]);

  useFrame(({ clock }) => {
    const splash = step === 'reveal' ? splashOf(secondsAt(clock.elapsedTime), falls) : 0;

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
