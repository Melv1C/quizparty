import { Shape, Vector2 } from 'three';

import { INK, PAINT } from '@/lib/paint';

type Spot = [x: number, y: number, z: number];

const FLAMES = [
  { size: 0.8, length: 3, colour: PAINT.coral },
  { size: 0.55, length: 2.2, colour: PAINT.sun },
];

const HULL = [
  [0.9, 0],
  [1.5, 1.2],
  [1.75, 2.8],
  [1.6, 4.6],
  [1.15, 6.2],
].map(([radius, height]) => new Vector2(radius, height));

const NOSE = [
  [1.15, 0],
  [0.75, 1],
  [0.3, 1.8],
  [0, 2.1],
].map(([radius, height]) => new Vector2(radius, height));

const FIN = new Shape()
  .moveTo(1.2, 2.6)
  .quadraticCurveTo(3, 1.8, 3, -1)
  .lineTo(2.5, -1)
  .quadraticCurveTo(2.2, 0.3, 1.1, 0.4);

const FIN_DEPTH = { depth: 0.24, bevelSize: 0.08, bevelThickness: 0.08 };

/** A rocket in flight, with its three fins and its flames. */
export function Rocket({ position, tilt }: { position: Spot; tilt: Spot }) {
  return (
    <group position={position} rotation={tilt}>
      {FLAMES.map(({ size, length, colour }, index) => (
        <mesh key={colour} position={[0, -0.5 - length / 2, index * 0.4]} rotation-x={Math.PI}>
          <coneGeometry args={[size, length, 16]} />
          <meshLambertMaterial color={colour} />
        </mesh>
      ))}
      <mesh>
        <latheGeometry args={[HULL, 24]} />
        <meshLambertMaterial color={PAINT.cream} />
      </mesh>
      <mesh position-y={6.2}>
        <latheGeometry args={[NOSE, 24]} />
        <meshLambertMaterial color={PAINT.coral} />
      </mesh>
      <mesh position-y={-0.2}>
        <cylinderGeometry args={[0.8, 1.05, 0.7, 20]} />
        <meshLambertMaterial color={INK} />
      </mesh>
      {[4.3, 2.4].map(height => (
        <group key={height} position={[0, height, 1.6]}>
          <mesh rotation-x={Math.PI / 2}>
            <cylinderGeometry args={[0.62, 0.62, 0.3, 24]} />
            <meshLambertMaterial color={PAINT.sun} />
          </mesh>
          <mesh position-z={0.06} rotation-x={Math.PI / 2}>
            <cylinderGeometry args={[0.42, 0.42, 0.3, 24]} />
            <meshLambertMaterial color={PAINT.sky} />
          </mesh>
        </group>
      ))}
      {[0, 1, 2].map(fin => (
        <group key={fin} rotation-y={-Math.PI / 6 + (fin * 2 * Math.PI) / 3}>
          <mesh position-z={-0.12}>
            <extrudeGeometry args={[FIN, FIN_DEPTH]} />
            <meshLambertMaterial color={PAINT.coral} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
