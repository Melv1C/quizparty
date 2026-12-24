import { useMemo, type ReactNode } from 'react';
import { DoubleSide, RepeatWrapping } from 'three';

import { roundedBox } from '@/features/stage/lib/geometry';
import { PIT } from '@/features/stage/lib/layout';
import { drawTexture, useDisposal } from '@/features/stage/lib/texture';
import { PAINT } from '@/lib/paint';

const WALL_HEIGHT = 16;
const WALL_TOP = WALL_HEIGHT - PIT.depth - 2;
const SIDE = 27;
const FRONT = 14;
const FLOOR = '#24359c';

const TITLE = 'DERNIER MOT'.split('');
const BLOCK_COLOURS = [PAINT.coral, PAINT.sun, PAINT.sky, PAINT.leaf, PAINT.candy];

const drawDots = () => {
  const texture = drawTexture({ width: 128, height: 128 }, context => {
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
  });

  texture.wrapS = RepeatWrapping;
  texture.wrapT = RepeatWrapping;

  texture.repeat.set(14, 4);

  return texture;
};

const drawLetter = (letter: string, colour: string) =>
  drawTexture({ width: 128, height: 128 }, context => {
    context.fillStyle = colour;

    context.fillRect(0, 0, 128, 128);

    context.fillStyle = PAINT.cream;

    context.beginPath();

    context.roundRect(14, 14, 100, 100, 14);

    context.fill();

    context.font = "900 92px 'Rubik Variable', sans-serif";
    context.fillStyle = PAINT.ink;

    context.fillText(letter, 64, 71);
  });

/** The inside of the giant toy box: its walls, and the toys left along them. */
export function ToyBox() {
  const dots = useMemo(() => drawDots(), []);

  useDisposal(dots);

  const wall = <meshLambertMaterial map={dots} side={DoubleSide} />;
  const wallY = WALL_TOP - WALL_HEIGHT / 2;

  return (
    <>
      <mesh renderOrder={2} position={[0, wallY, PIT.back]}>
        <planeGeometry args={[2 * SIDE, WALL_HEIGHT]} />
        {wall}
      </mesh>
      {[-1, 1].map(side => (
        <group key={side}>
          <mesh
            renderOrder={2}
            position={[side * SIDE, wallY, (PIT.back + FRONT) / 2]}
            rotation-y={(-side * Math.PI) / 2}
          >
            <planeGeometry args={[FRONT - PIT.back, WALL_HEIGHT]} />
            {wall}
          </mesh>
          <Rim position={[side * SIDE, WALL_TOP, (PIT.back + FRONT) / 2]} size={[1.6, 34]} />
        </group>
      ))}
      <mesh renderOrder={2} position-y={-PIT.depth - 1} rotation-x={-Math.PI / 2}>
        <planeGeometry args={[2 * SIDE, 70]} />
        <meshBasicMaterial color={FLOOR} />
      </mesh>
      <Rim position={[0, WALL_TOP, PIT.back]} size={[2 * SIDE + 1.6, 1.6]} />
      <TitleBlocks />
      <Toys />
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

function TitleBlocks() {
  return TITLE.map((letter, index) =>
    letter === ' ' ? null : (
      <LetterBlock
        // oxlint-disable-next-line react/no-array-index-key -- the title never changes
        key={index}
        letter={letter}
        colour={BLOCK_COLOURS[index % BLOCK_COLOURS.length] ?? PAINT.sun}
        position={[(index - 5) * 2.85, -1.6 + (index % 2) * 0.35, PIT.back + 2.4]}
        turn={Math.sin(index * 2.4) * 0.16}
      />
    ),
  );
}

function LetterBlock({
  letter,
  colour,
  position,
  turn,
}: {
  letter: string;
  colour: string;
  position: [number, number, number];
  turn: number;
}) {
  const texture = useMemo(() => drawLetter(letter, colour), [letter, colour]);

  useDisposal(texture);

  return (
    <group position={position} rotation={[-0.12, turn, turn * 0.6]}>
      <mesh geometry={roundedBox([2.6, 2.6, 2.6])}>
        <meshLambertMaterial color={colour} />
      </mesh>
      <mesh position-z={1.31}>
        <planeGeometry args={[2.15, 2.15]} />
        <meshLambertMaterial map={texture} />
      </mesh>
    </group>
  );
}

function Paint({ colour }: { colour: string }) {
  return <meshLambertMaterial color={colour} />;
}

function Toy({
  position,
  rotation,
  children,
}: {
  position: [number, number, number];
  rotation: [number, number, number];
  children: ReactNode;
}) {
  return (
    <group position={position} rotation={rotation}>
      {children}
    </group>
  );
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
      <mesh castShadow>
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
      <Toy position={[-20.5, -4.6, -8]} rotation={[0.1, 0, 0.12]}>
        {RINGS.map(({ radius, colour }, index) => (
          <mesh key={colour} castShadow position-y={index * 1.35} rotation-x={Math.PI / 2}>
            <torusGeometry args={[radius * 0.75, 0.75, 14, 36]} />
            <Paint colour={colour} />
          </mesh>
        ))}
        <mesh position-y={7}>
          <sphereGeometry args={[1, 20, 16]} />
          <Paint colour={PAINT.coral} />
        </mesh>
      </Toy>
      <Toy position={[20, -2, -10]} rotation={[-0.25, 0, -0.45]}>
        <Crayon colour={PAINT.candy} />
      </Toy>
      <Toy position={[22.5, -2.4, -6]} rotation={[-0.1, 0, -0.75]}>
        <Crayon colour={PAINT.leaf} />
      </Toy>
      <Toy position={[-20, -2.8, 3]} rotation={[0.3, 0.5, 0.3]}>
        <Brick colour={PAINT.coral} />
      </Toy>
      <Toy position={[19.5, -3, 3.5]} rotation={[0.2, -0.6, -0.2]}>
        <Brick colour={PAINT.sun} />
      </Toy>
    </>
  );
}

function Brick({ colour }: { colour: string }) {
  return (
    <>
      <mesh castShadow geometry={roundedBox([6, 2.6, 4], 0.15)}>
        <Paint colour={colour} />
      </mesh>
      {[-2, 0, 2].flatMap(x =>
        [-1, 1].map(z => (
          <mesh key={`${x} ${z}`} castShadow position={[x, 1.55, z]}>
            <cylinderGeometry args={[0.6, 0.6, 0.5, 20]} />
            <Paint colour={colour} />
          </mesh>
        )),
      )}
    </>
  );
}
