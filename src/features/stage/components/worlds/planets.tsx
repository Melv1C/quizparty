import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import type { Mesh } from 'three';

import { useDrawnTexture } from '@/features/stage/lib/texture';
import { PAINT } from '@/lib/paint';

type Spot = [x: number, y: number, z: number];

const TILE = { width: 512, height: 256 };
const TURN_SECONDS = 90;
const ORANGE = '#ffa95c';

const LANDS = [
  [70, 90, 46, 30],
  [100, 150, 24, 44],
  [230, 84, 40, 26],
  [256, 144, 34, 46],
  [340, 80, 62, 32],
  [392, 118, 30, 24],
  [430, 176, 32, 20],
] as const;

const drawEarth = (context: CanvasRenderingContext2D) => {
  context.fillStyle = '#2f8fe8';

  context.fillRect(0, 0, TILE.width, TILE.height);

  context.fillStyle = '#3fc978';

  for (const [x, y, width, height] of LANDS) {
    context.beginPath();

    context.ellipse(x, y, width, height, x, 0, 2 * Math.PI);

    context.fill();
  }

  context.fillStyle = '#f7fcff';

  context.fillRect(0, 0, TILE.width, 26);

  context.fillRect(0, TILE.height - 26, TILE.width, 26);
};

/** The Earth, which turns slowly. */
export function Earth({ position, radius }: { position: Spot; radius: number }) {
  const earthRef = useRef<Mesh>(null);
  const map = useDrawnTexture(TILE, drawEarth);

  useFrame(({ clock }) => {
    earthRef.current?.rotation.set(0.3, (clock.elapsedTime / TURN_SECONDS) * 2 * Math.PI, 0);
  });

  return (
    <mesh ref={earthRef} position={position}>
      <sphereGeometry args={[radius, 32, 20]} />
      <meshLambertMaterial map={map} />
    </mesh>
  );
}

/** A planet with a ring around it. */
export function RingedPlanet({ position, radius }: { position: Spot; radius: number }) {
  return (
    <group position={position} rotation={[0.35, 0, -0.35]}>
      <mesh>
        <sphereGeometry args={[radius, 28, 18]} />
        <meshLambertMaterial color={ORANGE} />
      </mesh>
      <mesh rotation-x={Math.PI / 2} scale-z={0.2}>
        <torusGeometry args={[radius * 1.65, radius * 0.24, 8, 48]} />
        <meshLambertMaterial color={PAINT.candy} />
      </mesh>
    </group>
  );
}
