import { DoubleSide, Shape, Vector2 } from 'three';

import { roundedBox } from '@/features/stage/lib/geometry';
import { INK, PAINT } from '@/lib/paint';

type Spot = [x: number, y: number, z: number];

const METAL = '#c4c0de';
const FOIL = '#ffb930';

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

/** A rocket that stands on its three fins, ready to leave. */
export function Rocket({ position: [x, y, z] }: { position: Spot }) {
  return (
    <group position={[x, y + 1.1, z]} rotation-y={-0.35}>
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

/** A lander wrapped in gold foil, on its four legs. */
export function Lander({ position, turn }: { position: Spot; turn: number }) {
  return (
    <group position={position} rotation-y={turn}>
      <mesh position-y={2.2} rotation-y={Math.PI / 8}>
        <cylinderGeometry args={[2.5, 2.5, 1.7, 8]} />
        <meshLambertMaterial color={FOIL} flatShading />
      </mesh>
      <mesh position-y={4} rotation-y={Math.PI / 8}>
        <cylinderGeometry args={[1.2, 2, 2, 8]} />
        <meshLambertMaterial color={PAINT.cream} flatShading />
      </mesh>
      <mesh position={[0, 2.1, 2.3]} geometry={roundedBox([1.2, 1.3, 0.3], 0.1)}>
        <meshLambertMaterial color={INK} />
      </mesh>
      {[-0.55, 0.55].map(x => (
        <mesh key={x} position={[x, 4.2, 1.5]} rotation-x={-0.35}>
          <circleGeometry args={[0.34, 16]} />
          <meshLambertMaterial color={PAINT.sky} />
        </mesh>
      ))}
      <mesh position={[0, 5.4, 0]}>
        <cylinderGeometry args={[0.07, 0.07, 1, 6]} />
        <meshLambertMaterial color={METAL} />
      </mesh>
      <Dish position={[0, 5.9, 0]} />
      {[0, 1, 2, 3].map(leg => (
        <group key={leg} rotation-y={Math.PI / 4 + (leg * Math.PI) / 2}>
          <mesh position={[0, 1.3, 2.9]} rotation-x={-0.6}>
            <cylinderGeometry args={[0.14, 0.14, 2.9, 8]} />
            <meshLambertMaterial color={METAL} />
          </mesh>
          <mesh position={[0, 0.15, 3.7]}>
            <cylinderGeometry args={[0.65, 0.75, 0.25, 16]} />
            <meshLambertMaterial color={METAL} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function Dish({ position }: { position: Spot }) {
  return (
    <group position={position} rotation-x={-2.3}>
      <mesh position-y={-0.95}>
        <sphereGeometry args={[0.95, 20, 6, 0, 2 * Math.PI, 0, 1]} />
        <meshLambertMaterial color={METAL} side={DoubleSide} />
      </mesh>
    </group>
  );
}

/** A flag, held up by a bar since the moon has no wind. */
export function Flag({ position }: { position: Spot }) {
  return (
    <group position={position} rotation-y={0.35}>
      <mesh position-y={2.4}>
        <cylinderGeometry args={[0.09, 0.09, 4.8, 8]} />
        <meshLambertMaterial color={METAL} />
      </mesh>
      <mesh position={[1.15, 3.9, 0]} geometry={roundedBox([2.2, 1.5, 0.14], 0.06)}>
        <meshLambertMaterial color={PAINT.grape} />
      </mesh>
      <mesh position={[1.15, 3.9, 0.08]} rotation-x={Math.PI / 2}>
        <cylinderGeometry args={[0.42, 0.42, 0.08, 20]} />
        <meshLambertMaterial color={PAINT.sun} />
      </mesh>
    </group>
  );
}

/** A little car for the moon, with its dish. */
export function Rover({ position, turn }: { position: Spot; turn: number }) {
  return (
    <group position={position} rotation-y={turn}>
      <mesh position-y={1.1} geometry={roundedBox([2.4, 0.6, 3.6], 0.2)}>
        <meshLambertMaterial color={PAINT.cream} />
      </mesh>
      <mesh position={[0, 1.7, -0.5]} geometry={roundedBox([1.8, 0.8, 0.9], 0.2)}>
        <meshLambertMaterial color={PAINT.coral} />
      </mesh>
      <mesh position={[0.8, 2.2, 1.3]}>
        <cylinderGeometry args={[0.07, 0.07, 1.8, 6]} />
        <meshLambertMaterial color={METAL} />
      </mesh>
      <Dish position={[0.8, 3.1, 1.3]} />
      {[-1.4, 1.4].flatMap(x =>
        [-1.3, 1.3].map(z => (
          <mesh key={`${x} ${z}`} position={[x, 0.7, z]} rotation-z={Math.PI / 2}>
            <cylinderGeometry args={[0.75, 0.75, 0.5, 18]} />
            <meshLambertMaterial color={INK} />
          </mesh>
        )),
      )}
    </group>
  );
}
