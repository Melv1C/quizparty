import { DoubleSide, PlaneGeometry } from 'three';

import { PAINT } from '@/lib/paint';

const GREEN = { palm: '#2f9a4f', fern: '#1f7f5c', pad: '#3a9c58' };
const TRUNK = { dark: '#7a4c33', light: '#94613f' };

type Spot = [x: number, y: number, z: number];

const bentLeaf = () => {
  const geometry = new PlaneGeometry(1, 1, 2, 7);
  const { position } = geometry.attributes;

  for (let index = 0; index < (position?.count ?? 0); index += 1) {
    const side = (position?.getX(index) ?? 0) * 2;
    const along = (position?.getY(index) ?? 0) + 0.5;
    const width = 0.17 * Math.sin(Math.PI * Math.min(1, along * 0.92 + 0.06));
    const height = 0.35 * along - 0.75 * along ** 2 - Math.abs(side) * width * 0.6;

    position?.setXYZ(index, side * width, height, along);
  }

  geometry.computeVertexNormals();

  return geometry;
};

const LEAF = bentLeaf();

/** Leaves that spread from one point, like the top of a palm tree or a fern. */
export function Leaves({
  count,
  length,
  rise = 0,
  colour = GREEN.fern,
}: {
  count: number;
  length: number;
  /** How much they point up, in radians */
  rise?: number;
  colour?: string;
}) {
  return Array.from({ length: count }, (_, index) => (
    <group key={index} rotation-y={(index / count) * 2 * Math.PI}>
      <mesh geometry={LEAF} scale={length} rotation-x={-rise - (index % 2) * 0.25}>
        <meshLambertMaterial color={colour} side={DoubleSide} flatShading />
      </mesh>
    </group>
  ));
}

const RINGS = 7;
const RING_HEIGHT = 1.25;

/** A palm tree made of toy rings, which leans to one side. */
export function PalmTree({ position, lean }: { position: Spot; lean: number }) {
  const leanAt = (ring: number) => lean * (ring / RINGS) ** 2;

  return (
    <group position={position}>
      {Array.from({ length: RINGS }, (_, ring) => (
        <mesh key={ring} position={[leanAt(ring), (ring + 0.5) * RING_HEIGHT, 0]}>
          <cylinderGeometry args={[0.95 - ring * 0.05, 0.7 - ring * 0.04, RING_HEIGHT, 10]} />
          <meshLambertMaterial color={ring % 2 === 0 ? TRUNK.dark : TRUNK.light} />
        </mesh>
      ))}
      <group position={[leanAt(RINGS), RINGS * RING_HEIGHT, 0]}>
        <Leaves count={9} length={5.6} rise={0.3} colour={GREEN.palm} />
        {[0, 2, 4].map(turn => (
          <mesh key={turn} position={[Math.sin(turn) * 0.8, -0.5, Math.cos(turn) * 0.8]}>
            <sphereGeometry args={[0.55, 12, 10]} />
            <meshLambertMaterial color={TRUNK.dark} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

const PETALS = 6;

/** A big flower that faces the players. */
export function Flower({
  position,
  size,
  colour,
}: {
  position: Spot;
  size: number;
  colour: string;
}) {
  return (
    <group position={position} scale={size} rotation-x={-0.2}>
      {Array.from({ length: PETALS }, (_, index) => (
        <group key={index} rotation-z={(index / PETALS) * 2 * Math.PI}>
          <mesh position-y={0.72} scale={[0.42, 0.62, 0.2]}>
            <sphereGeometry args={[1, 14, 10]} />
            <meshLambertMaterial color={colour} />
          </mesh>
        </group>
      ))}
      <mesh position-z={0.15} scale-z={0.6}>
        <sphereGeometry args={[0.45, 14, 10]} />
        <meshLambertMaterial color={PAINT.sun} />
      </mesh>
    </group>
  );
}

/** A round leaf that floats on the river. */
export function LilyPad({ position, size }: { position: Spot; size: number }) {
  return (
    <mesh position={position} rotation-y={size * 9} scale={[size, 1, size]}>
      <cylinderGeometry args={[1, 0.9, 0.25, 24, 1, false, 0.3, 2 * Math.PI - 0.6]} />
      <meshLambertMaterial color={GREEN.pad} />
    </mesh>
  );
}
