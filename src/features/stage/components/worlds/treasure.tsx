import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import { Shape, type Group } from 'three';

import { roundedBox } from '@/features/stage/lib/geometry';
import { scatter } from '@/features/stage/lib/scatter';
import { SURFACE } from '@/features/stage/lib/surface';
import { PAINT } from '@/lib/paint';

type Spot = [x: number, y: number, z: number];

const SAND = '#ffdf9e';
const WOOD = '#8a4f2c';
const GOLD = '#ffc928';
const SHARK = '#5d6f86';

/** A round island of sand. */
export function Island({
  position: [x, z],
  radius,
}: {
  position: [number, number];
  radius: number;
}) {
  return (
    <mesh position={[x, SURFACE - 0.3, z]} scale={[radius, 1.6, radius]}>
      <sphereGeometry args={[1, 28, 10, 0, 2 * Math.PI, 0, Math.PI / 2]} />
      <meshLambertMaterial color={SAND} />
    </mesh>
  );
}

const COINS = Array.from({ length: 26 }, (_, index) => {
  const around = scatter(index) * 2 * Math.PI;
  const away = Math.sqrt(scatter(index + 0.5));

  return {
    x: Math.cos(around) * away * 1.7,
    y: 1.95 + (1 - away) * 0.7,
    z: Math.sin(around) * away * 0.95,
    tilt: (scatter(index + 0.3) - 0.5) * 1.4,
  };
});

/** An open chest, full of gold. */
export function TreasureChest({ position, turn }: { position: Spot; turn: number }) {
  return (
    <group position={position} rotation-y={turn}>
      <mesh position-y={1} geometry={roundedBox([4.4, 2, 2.8], 0.2)}>
        <meshLambertMaterial color={WOOD} />
      </mesh>
      <group position={[0, 2, -1.4]} rotation-x={-1.1}>
        <mesh position={[0, 0.3, 1.4]} geometry={roundedBox([4.4, 0.9, 2.8], 0.4)}>
          <meshLambertMaterial color={WOOD} />
        </mesh>
      </group>
      {[-1.5, 1.5].map(x => (
        <mesh key={x} position={[x, 1, 0]} geometry={roundedBox([0.45, 2.1, 2.95], 0.1)}>
          <meshLambertMaterial color={PAINT.sun} />
        </mesh>
      ))}
      <mesh position={[0, 1.5, 1.45]} geometry={roundedBox([0.8, 0.9, 0.25], 0.1)}>
        <meshLambertMaterial color={PAINT.sun} />
      </mesh>
      {COINS.map(({ x, y, z, tilt }) => (
        <mesh key={`${x} ${z}`} position={[x, y, z]} rotation={[tilt, 0, tilt]}>
          <cylinderGeometry args={[0.42, 0.42, 0.14, 14]} />
          <meshLambertMaterial color={GOLD} />
        </mesh>
      ))}
    </group>
  );
}

const FIN = new Shape();

FIN.moveTo(-1, 0);

FIN.quadraticCurveTo(-0.5, 1.5, 0.75, 1.8);

FIN.quadraticCurveTo(0.35, 0.8, 0.8, 0);

const FIN_DEPTH = { depth: 0.24, bevelSize: 0.08, bevelThickness: 0.08 };

/** The fin of a shark that swims in circles. */
export function SharkFin({
  position: [x, z],
  radius,
  seconds,
}: {
  position: [x: number, z: number];
  radius: number;
  /** How long one round takes */
  seconds: number;
}) {
  const finRef = useRef<Group>(null);

  useFrame(({ clock }) => {
    const angle = (clock.elapsedTime / seconds) * 2 * Math.PI + x;

    finRef.current?.position.set(
      x + Math.cos(angle) * radius,
      SURFACE - 0.1 + Math.sin(clock.elapsedTime * 2 + x) * 0.15,
      z + Math.sin(angle) * radius,
    );

    finRef.current?.rotation.set(0, Math.PI / 2 - angle, 0);
  });

  return (
    <group ref={finRef}>
      <mesh position-z={-0.12} scale={[1.2, 1.2, 1]}>
        <extrudeGeometry args={[FIN, FIN_DEPTH]} />
        <meshLambertMaterial color={SHARK} />
      </mesh>
    </group>
  );
}
