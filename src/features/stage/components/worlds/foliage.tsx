import { useFrame } from '@react-three/fiber';
import { useLayoutEffect, useRef } from 'react';
import { Color, Matrix4, Vector3, type Group, type InstancedMesh } from 'three';

import { PIT } from '@/features/stage/lib/layout';
import { scatter } from '@/features/stage/lib/scatter';
import { INK, PAINT } from '@/lib/paint';

const GREEN = { dark: new Color('#0d4a45'), light: new Color('#3b9450') };
const ROWS = 6;
const GAP = 2.9;

const BUSHES = Array.from({ length: 40 * ROWS }, (_, index) => {
  const row = index % ROWS;
  const column = Math.floor(index / ROWS);
  const isBack = column < 20;
  const along = isBack ? column - 9.5 : Math.floor((column - 20) / 2);
  const nudge = (scatter(index) - 0.5) * 1.4;
  const side = column % 2 === 0 ? -1 : 1;
  const depth = scatter(index + 0.4) * 1.4;

  return {
    x: isBack ? along * GAP + nudge : side * (27.5 - depth),
    y: -PIT.depth + row * 2.6 + scatter(index + 0.2),
    z: isBack ? PIT.back - 1.5 + depth : PIT.back + 2 + along * 3.4 + nudge,
    size: 2.1 + scatter(index + 0.6) * 0.8,
    colour: GREEN.dark
      .clone()
      .lerp(GREEN.light, (row / (ROWS - 1)) * 0.65 + scatter(index + 0.8) * 0.35),
  };
});

const matrix = new Matrix4();
const scale = new Vector3();

/** The bushes that close the jungle, at the back and on the sides. */
export function Foliage() {
  const bushesRef = useRef<InstancedMesh>(null);

  useLayoutEffect(() => {
    for (const [index, { x, y, z, size, colour }] of BUSHES.entries()) {
      matrix.makeRotationY(index).scale(scale.setScalar(size)).setPosition(x, y, z);

      bushesRef.current?.setMatrixAt(index, matrix);

      bushesRef.current?.setColorAt(index, colour);
    }
  }, []);

  return (
    <instancedMesh
      ref={bushesRef}
      args={[undefined, undefined, BUSHES.length]}
      frustumCulled={false}
      renderOrder={1}
    >
      <icosahedronGeometry args={[1, 1]} />
      <meshLambertMaterial flatShading />
    </instancedMesh>
  );
}

const BLINK_SECONDS = 0.18;

/** Two eyes that watch from the bushes, and blink. */
export function Eyes({ position }: { position: [x: number, y: number, z: number] }) {
  const eyesRef = useRef<Group>(null);
  const seed = scatter(position[0]);

  useFrame(({ clock }) => {
    const sinceBlink = (clock.elapsedTime + seed * 5) % (3 + seed * 3);

    eyesRef.current?.scale.setY(sinceBlink < BLINK_SECONDS ? 0.08 : 1);
  });

  return (
    <group ref={eyesRef} position={position}>
      {[-0.55, 0.55].map(x => (
        <group key={x} position-x={x}>
          <mesh scale-z={0.5}>
            <sphereGeometry args={[0.48, 16, 12]} />
            <meshBasicMaterial color={PAINT.cream} />
          </mesh>
          <mesh position={[0, -0.05, 0.2]} scale-z={0.5}>
            <sphereGeometry args={[0.24, 12, 10]} />
            <meshBasicMaterial color={INK} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
