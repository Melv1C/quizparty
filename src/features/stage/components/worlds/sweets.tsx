import { CatmullRomCurve3, RepeatWrapping, TubeGeometry, Vector3 } from 'three';

import { scatter } from '@/features/stage/lib/scatter';
import { useDrawnTexture } from '@/features/stage/lib/texture';
import { PAINT } from '@/lib/paint';

type Spot = [x: number, y: number, z: number];

const DOUGH = '#e0a35c';
const CHIP = '#5a2f1c';
const SPRINKLES = [PAINT.sun, PAINT.sky, PAINT.cream, PAINT.grape, PAINT.coral];

const TILE = { width: 64, height: 64 };

const drawStripes = (context: CanvasRenderingContext2D) => {
  context.fillStyle = PAINT.cream;

  context.fillRect(0, 0, 64, 64);

  context.fillStyle = PAINT.coral;

  for (const x of [-64, 0, 64]) {
    context.beginPath();

    context.moveTo(x, 0);

    context.lineTo(x + 32, 0);

    context.lineTo(x + 96, 64);

    context.lineTo(x + 64, 64);

    context.fill();
  }
};

const HOOK = Array.from({ length: 9 }, (_, index) => {
  const angle = (index / 8) * Math.PI;

  return new Vector3(1.9 - Math.cos(angle) * 1.9, 7 + Math.sin(angle) * 1.9, 0);
});

const CANE = new TubeGeometry(
  new CatmullRomCurve3([new Vector3(0, 0, 0), new Vector3(0, 3.5, 0), ...HOOK]),
  48,
  0.6,
  12,
);

/** A striped candy cane, planted in the chocolate. */
export function CandyCane({
  position,
  turn,
  tilt,
}: {
  position: Spot;
  turn: number;
  tilt: number;
}) {
  const stripes = useDrawnTexture(TILE, drawStripes);

  return (
    <mesh geometry={CANE} position={position} rotation={[0, turn, tilt]}>
      <meshLambertMaterial
        map={stripes}
        map-wrapS={RepeatWrapping}
        map-wrapT={RepeatWrapping}
        map-repeat={[9, 1]}
      />
    </mesh>
  );
}

const SPRINKLE_COUNT = 22;

/** A donut that lies flat, with icing and sprinkles. */
export function Donut({ position, icing }: { position: Spot; icing: string }) {
  return (
    <group position={position} rotation-x={-Math.PI / 2}>
      <mesh>
        <torusGeometry args={[2.1, 1.15, 14, 32]} />
        <meshLambertMaterial color={DOUGH} />
      </mesh>
      <mesh position-z={0.22}>
        <torusGeometry args={[2.1, 1.12, 14, 32]} />
        <meshLambertMaterial color={icing} />
      </mesh>
      {Array.from({ length: SPRINKLE_COUNT }, (_, index) => {
        const around = (index / SPRINKLE_COUNT) * 2 * Math.PI;
        const across = (scatter(index) - 0.5) * 2;
        const radius = 2.1 + Math.sin(across) * 1.14;

        return (
          <mesh
            key={index}
            position={[
              Math.cos(around) * radius,
              Math.sin(around) * radius,
              0.22 + Math.cos(across) * 1.14,
            ]}
            rotation-z={index * 2}
          >
            <capsuleGeometry args={[0.09, 0.32, 3, 6]} />
            <meshLambertMaterial color={SPRINKLES[index % SPRINKLES.length]} />
          </mesh>
        );
      })}
    </group>
  );
}

const CHIP_COUNT = 7;

/** A round biscuit with chocolate chips, which faces the players. */
export function Cookie({ position, size }: { position: Spot; size: number }) {
  return (
    <group position={position} scale={size} rotation-z={position[0]}>
      <mesh rotation-x={Math.PI / 2}>
        <cylinderGeometry args={[1, 1.1, 0.35, 24]} />
        <meshLambertMaterial color={DOUGH} />
      </mesh>
      {Array.from({ length: CHIP_COUNT }, (_, index) => {
        const radius = index === 0 ? 0 : 0.5 + scatter(index) * 0.25;

        return (
          <mesh
            key={index}
            position={[Math.cos(index) * radius, Math.sin(index) * radius, 0.17]}
            scale-z={0.6}
          >
            <sphereGeometry args={[0.16, 10, 8]} />
            <meshLambertMaterial color={CHIP} />
          </mesh>
        );
      })}
    </group>
  );
}

/** A macaron, which lies flat. */
export function Macaron({ position, colour }: { position: Spot; colour: string }) {
  return (
    <group position={position}>
      {[-0.62, 0.62].map(y => (
        <mesh key={y} position-y={y} scale-y={0.42}>
          <sphereGeometry args={[1.9, 24, 14]} />
          <meshLambertMaterial color={colour} />
        </mesh>
      ))}
      <mesh>
        <cylinderGeometry args={[1.7, 1.7, 0.7, 24]} />
        <meshLambertMaterial color={PAINT.cream} />
      </mesh>
    </group>
  );
}
