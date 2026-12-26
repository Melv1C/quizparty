import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import type { Group } from 'three';

import { Still } from '@/features/stage/components/still';
import { useDrawnTexture } from '@/features/stage/lib/texture';
import { INK, PAINT } from '@/lib/paint';

type Spot = [x: number, y: number, z: number];

const FEATHERS = '#2b2f4a';
const BEAK = '#ff9f2e';
const SNOW = '#f7fcff';
const JOINT = '#a9d4f2';

/** A toy penguin that sways from one foot to the other. */
export function Penguin({ position, size, turn }: { position: Spot; size: number; turn: number }) {
  const bodyRef = useRef<Group>(null);

  useFrame(({ clock }) => {
    bodyRef.current?.rotation.set(0, turn, Math.sin(clock.elapsedTime * 2.4 + position[0]) * 0.1);
  });

  return (
    <group ref={bodyRef} position={position} scale={size}>
      <Still>
        <mesh position-y={1.05}>
          <capsuleGeometry args={[0.62, 0.8, 6, 18]} />
          <meshLambertMaterial color={FEATHERS} />
        </mesh>
        <mesh position={[0, 0.9, 0.22]} scale={[0.48, 0.72, 0.46]}>
          <sphereGeometry args={[1, 18, 14]} />
          <meshLambertMaterial color={SNOW} />
        </mesh>
        <mesh position={[0, 1.5, 0.68]} rotation-x={Math.PI / 2}>
          <coneGeometry args={[0.15, 0.36, 10]} />
          <meshLambertMaterial color={BEAK} />
        </mesh>
        {[-1, 1].map(side => (
          <group key={side}>
            <mesh position={[side * 0.24, 1.7, 0.53]}>
              <sphereGeometry args={[0.13, 10, 8]} />
              <meshLambertMaterial color={SNOW} />
            </mesh>
            <mesh position={[side * 0.24, 1.7, 0.63]}>
              <sphereGeometry args={[0.07, 8, 6]} />
              <meshLambertMaterial color={INK} />
            </mesh>
            <mesh position={[side * 0.66, 1, 0]} rotation-z={side * 0.45} scale={[0.12, 0.5, 0.26]}>
              <sphereGeometry args={[1, 10, 8]} />
              <meshLambertMaterial color={FEATHERS} />
            </mesh>
            <mesh position={[side * 0.28, 0.05, 0.28]} scale={[0.22, 0.1, 0.34]}>
              <sphereGeometry args={[1, 10, 8]} />
              <meshLambertMaterial color={BEAK} />
            </mesh>
          </group>
        ))}
      </Still>
    </group>
  );
}

const TILE = { width: 256, height: 128 };

const drawBricks = (context: CanvasRenderingContext2D) => {
  context.fillStyle = SNOW;

  context.fillRect(0, 0, TILE.width, TILE.height);

  context.fillStyle = JOINT;

  for (let row = 0; row < 4; row += 1) {
    context.fillRect(0, row * 32, TILE.width, 3);

    for (let brick = 0; brick < 4; brick += 1) {
      context.fillRect(brick * 64 + (row % 2) * 32, row * 32, 3, 32);
    }
  }
};

/** An igloo, with its door towards the players. */
export function Igloo({ position, turn }: { position: Spot; turn: number }) {
  const bricks = useDrawnTexture(TILE, drawBricks);

  return (
    <group position={position} rotation-y={turn}>
      <mesh>
        <sphereGeometry args={[3.4, 28, 14, 0, 2 * Math.PI, 0, Math.PI / 2]} />
        <meshLambertMaterial map={bricks} />
      </mesh>
      <mesh position={[0, 0, 3.1]} rotation-x={Math.PI / 2}>
        <cylinderGeometry args={[1.5, 1.5, 1.8, 20]} />
        <meshLambertMaterial color={SNOW} />
      </mesh>
      <mesh position={[0, 0, 4.02]}>
        <circleGeometry args={[1.1, 20]} />
        <meshLambertMaterial color={INK} />
      </mesh>
      <mesh position={[0, 3.9, 0]} rotation-z={-0.1}>
        <cylinderGeometry args={[0.07, 0.07, 2, 6]} />
        <meshLambertMaterial color={FEATHERS} />
      </mesh>
      <mesh position={[0.7, 4.5, 0]}>
        <boxGeometry args={[1.2, 0.75, 0.08]} />
        <meshLambertMaterial color={PAINT.coral} />
      </mesh>
    </group>
  );
}
