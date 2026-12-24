import { useFrame } from '@react-three/fiber';
import { useLayoutEffect, useRef } from 'react';
import { Color, DoubleSide, Object3D, type InstancedMesh } from 'three';

import { scatter } from '@/features/stage/lib/scatter';
import { useStepClock } from '@/features/stage/lib/use-step-clock';
import { PAINT } from '@/lib/paint';

const COLOURS = [PAINT.coral, PAINT.sun, PAINT.sky, PAINT.candy, PAINT.leaf];
const HEIGHT = 16;

const PIECES = Array.from({ length: 160 }, (_, index) => ({
  x: (scatter(index) - 0.5) * 30,
  z: -13 + scatter(index + 0.2) * 16,
  start: scatter(index + 0.4) * HEIGHT,
  speed: 2.5 + scatter(index + 0.6) * 2,
  turn: 2 + scatter(index + 0.8) * 4,
  colour: new Color(COLOURS[index % COLOURS.length]),
}));

const piece = new Object3D();

/** Confetti that rains on the podium, once the winner has landed after `delay` seconds. */
export function Confetti({ delay }: { delay: number }) {
  const piecesRef = useRef<InstancedMesh>(null);
  const secondsAt = useStepClock('confetti');

  useLayoutEffect(() => {
    for (const [index, { colour }] of PIECES.entries()) {
      piecesRef.current?.setColorAt(index, colour);
    }
  }, []);

  useFrame(({ clock }) => {
    const seconds = secondsAt(clock.elapsedTime) - delay;

    if (piecesRef.current === null) {
      return;
    }

    piecesRef.current.visible = seconds > 0;

    for (const [index, { x, z, start, speed, turn }] of PIECES.entries()) {
      const fallen = seconds * speed - start;

      piece.position.set(
        x + Math.sin(seconds * 1.5 + index),
        HEIGHT - (fallen > 0 ? fallen % (HEIGHT + 6) : -6),
        z,
      );

      piece.rotation.set(seconds * turn, index, seconds * turn * 0.7);

      piece.updateMatrix();

      piecesRef.current.setMatrixAt(index, piece.matrix);
    }

    piecesRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh
      ref={piecesRef}
      args={[undefined, undefined, PIECES.length]}
      frustumCulled={false}
    >
      <planeGeometry args={[0.32, 0.22]} />
      <meshBasicMaterial side={DoubleSide} />
    </instancedMesh>
  );
}
