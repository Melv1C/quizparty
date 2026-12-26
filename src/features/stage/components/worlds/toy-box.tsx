import { DoubleSide, RepeatWrapping } from 'three';

import { Still } from '@/features/stage/components/still';
import { roundedBox } from '@/features/stage/lib/geometry';
import { PIT } from '@/features/stage/lib/layout';
import type { Part } from '@/features/stage/lib/motion';
import { useDrawnTexture } from '@/features/stage/lib/texture';
import { PAINT } from '@/lib/paint';

import { BallPit } from './ball-pit';
import { TitleBlocks } from './parts/title-blocks';

const WALL_HEIGHT = 16;
const WALL_TOP = WALL_HEIGHT - PIT.depth - 2;
const SIDE = 27;
const FRONT = 14;
const FLOOR = '#24359c';

const BLOCK_COLOURS = [PAINT.coral, PAINT.sun, PAINT.sky, PAINT.leaf, PAINT.candy];

const TILE = { width: 128, height: 128 };

const drawDots = (context: CanvasRenderingContext2D) => {
  context.fillStyle = PAINT.wall;

  context.fillRect(0, 0, 128, 128);

  context.fillStyle = '#4a6af7';

  for (const [x, y] of [
    [32, 32],
    [96, 96],
  ] satisfies [number, number][]) {
    context.beginPath();

    context.arc(x, y, 15, 0, 2 * Math.PI);

    context.fill();
  }
};

/** The inside of the giant toy box: its walls, the toys left along them, and its ball pit. */
export function ToyBox({ step }: { step: Part['step'] }) {
  const dots = useDrawnTexture(TILE, drawDots);

  const wall = (
    <meshLambertMaterial
      map={dots}
      map-wrapS={RepeatWrapping}
      map-wrapT={RepeatWrapping}
      map-repeat={[14, 4]}
      side={DoubleSide}
    />
  );

  const wallY = WALL_TOP - WALL_HEIGHT / 2;

  return (
    <>
      <mesh renderOrder={2} position={[0, wallY, PIT.back]}>
        <planeGeometry args={[2 * SIDE, WALL_HEIGHT]} />
        {wall}
      </mesh>
      {[-1, 1].map(side => (
        <mesh
          key={side}
          renderOrder={2}
          position={[side * SIDE, wallY, (PIT.back + FRONT) / 2]}
          rotation-y={(-side * Math.PI) / 2}
        >
          <planeGeometry args={[FRONT - PIT.back, WALL_HEIGHT]} />
          {wall}
        </mesh>
      ))}
      <mesh renderOrder={2} position-y={-PIT.depth - 1} rotation-x={-Math.PI / 2}>
        <planeGeometry args={[2 * SIDE, 70]} />
        <meshBasicMaterial color={FLOOR} />
      </mesh>
      <Still>
        <Rim position={[0, WALL_TOP, PIT.back]} size={[2 * SIDE + 1.6, 1.6]} />
        {[-1, 1].map(side => (
          <Rim
            key={side}
            position={[side * SIDE, WALL_TOP, (PIT.back + FRONT) / 2]}
            size={[1.6, 34]}
          />
        ))}
        <Toys />
      </Still>
      <TitleBlocks colours={BLOCK_COLOURS} />
      <BallPit step={step} />
    </>
  );
}

function Rim({
  position,
  size: [width, depth],
}: {
  position: [number, number, number];
  size: [number, number];
}) {
  return (
    <mesh position={position} geometry={roundedBox([width, 1.4, depth])}>
      <meshLambertMaterial color={PAINT.sun} />
    </mesh>
  );
}

function Paint({ colour }: { colour: string }) {
  return <meshLambertMaterial color={colour} />;
}

const RINGS = [
  { radius: 3, colour: PAINT.coral },
  { radius: 2.6, colour: PAINT.sun },
  { radius: 2.2, colour: PAINT.leaf },
  { radius: 1.8, colour: PAINT.sky },
  { radius: 1.4, colour: PAINT.grape },
];

function Crayon({ colour }: { colour: string }) {
  return (
    <>
      <mesh>
        <cylinderGeometry args={[0.9, 0.9, 9, 20]} />
        <Paint colour={colour} />
      </mesh>
      <mesh>
        <cylinderGeometry args={[0.93, 0.93, 6, 20]} />
        <Paint colour={PAINT.cream} />
      </mesh>
      <mesh position-y={5.3}>
        <cylinderGeometry args={[0.25, 0.75, 1.6, 20]} />
        <Paint colour={colour} />
      </mesh>
    </>
  );
}

function Toys() {
  return (
    <>
      <group position={[-20.5, -4.6, -8]} rotation={[0.1, 0, 0.12]}>
        {RINGS.map(({ radius, colour }, index) => (
          <mesh key={colour} position-y={index * 1.35} rotation-x={Math.PI / 2}>
            <torusGeometry args={[radius * 0.75, 0.75, 10, 28]} />
            <Paint colour={colour} />
          </mesh>
        ))}
        <mesh position-y={7}>
          <sphereGeometry args={[1, 20, 16]} />
          <Paint colour={PAINT.coral} />
        </mesh>
      </group>
      <group position={[20, -2, -10]} rotation={[-0.25, 0, -0.45]}>
        <Crayon colour={PAINT.candy} />
      </group>
      <group position={[22.5, -2.4, -6]} rotation={[-0.1, 0, -0.75]}>
        <Crayon colour={PAINT.leaf} />
      </group>
      <group position={[-20, -2.8, 3]} rotation={[0.3, 0.5, 0.3]}>
        <Brick colour={PAINT.coral} />
      </group>
      <group position={[19.5, -3, 3.5]} rotation={[0.2, -0.6, -0.2]}>
        <Brick colour={PAINT.sun} />
      </group>
    </>
  );
}

function Brick({ colour }: { colour: string }) {
  return (
    <>
      <mesh geometry={roundedBox([6, 2.6, 4], 0.15)}>
        <Paint colour={colour} />
      </mesh>
      {[-2, 0, 2].flatMap(x =>
        [-1, 1].map(z => (
          <mesh key={`${x} ${z}`} position={[x, 1.55, z]}>
            <cylinderGeometry args={[0.6, 0.6, 0.5, 20]} />
            <Paint colour={colour} />
          </mesh>
        )),
      )}
    </>
  );
}
