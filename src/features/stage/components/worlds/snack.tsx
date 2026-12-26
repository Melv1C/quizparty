import { useLayoutEffect, useRef, type ReactNode } from 'react';
import { Matrix4, type InstancedMesh } from 'three';

import { Still } from '@/features/stage/components/still';
import { roundedBox } from '@/features/stage/lib/geometry';
import { PIT } from '@/features/stage/lib/layout';
import type { Part } from '@/features/stage/lib/motion';
import { scatter } from '@/features/stage/lib/scatter';
import { PAINT } from '@/lib/paint';

import { ChocolateFall, HotChocolate } from './chocolate';
import { TitleBlocks } from './parts/title-blocks';
import { CandyCane, Cookie, Donut, Macaron } from './sweets';

const BAR = '#ff9cc4';
const ICING = '#fff6ea';

const WALL_HEIGHT = 16;
const WALL_Y = WALL_HEIGHT / 2 - PIT.depth - 2;
const SIDE = 27;
const FRONT = 14;
const SQUARE = { width: 3.6, height: 3.2 };

const BLOCK_COLOURS = [PAINT.sky, PAINT.sun, PAINT.grape, PAINT.coral];

function Pieces({ places, children }: { places: Matrix4[]; children: ReactNode }) {
  const piecesRef = useRef<InstancedMesh>(null);

  useLayoutEffect(() => {
    for (const [index, place] of places.entries()) {
      piecesRef.current?.setMatrixAt(index, place);
    }
  }, [places]);

  return (
    <instancedMesh
      ref={piecesRef}
      args={[undefined, undefined, places.length]}
      frustumCulled={false}
      renderOrder={2}
    >
      {children}
    </instancedMesh>
  );
}

const squaresOf = (columns: number) =>
  Array.from({ length: columns * 5 }, (_, index) =>
    new Matrix4().makeTranslation(
      ((index % columns) - (columns - 1) / 2) * SQUARE.width,
      (Math.floor(index / columns) - 2) * SQUARE.height,
      0,
    ),
  );

const dripsOf = (columns: number) =>
  Array.from({ length: columns * 2 }, (_, index) => {
    const length = 0.7 + scatter(index + columns) * 1.5;

    return new Matrix4()
      .makeScale(1, length, 1)
      .setPosition((index - columns + 0.5) * (SQUARE.width / 2), WALL_HEIGHT / 2 - length, 0.5);
  });

const BACK = { columns: 15, squares: squaresOf(15), drips: dripsOf(15) };
const FLANK = { columns: 10, squares: squaresOf(10), drips: dripsOf(10) };

function ChocolateBar({ wall: { columns, squares, drips } }: { wall: typeof BACK }) {
  return (
    <>
      <Pieces places={squares}>
        <primitive attach="geometry" object={roundedBox([SQUARE.width, SQUARE.height, 1], 0.35)} />
        <meshLambertMaterial color={BAR} />
      </Pieces>
      <Pieces places={drips}>
        <capsuleGeometry args={[0.92, 1, 3, 10]} />
        <meshLambertMaterial color={ICING} />
      </Pieces>
      <mesh
        position={[0, WALL_HEIGHT / 2 + 0.3, 0]}
        geometry={roundedBox([columns * SQUARE.width, 1.8, 2.8], 0.8)}
      >
        <meshLambertMaterial color={ICING} />
      </mesh>
    </>
  );
}

/** A giant afternoon snack: walls of pink chocolate, sweets all around, and hot chocolate below. */
export function Snack({ step }: { step: Part['step'] }) {
  return (
    <>
      <group position={[0, WALL_Y, PIT.back]}>
        <ChocolateBar wall={BACK} />
        {[-17, 17].map(x => (
          <group key={x} position={[x, 0, 1.6]}>
            <ChocolateFall size={[3.6, WALL_HEIGHT]} />
          </group>
        ))}
      </group>
      {[-1, 1].map(side => (
        <group
          key={side}
          position={[side * SIDE, WALL_Y, (PIT.back + FRONT) / 2]}
          rotation-y={(-side * Math.PI) / 2}
        >
          <ChocolateBar wall={FLANK} />
        </group>
      ))}
      <Still>
        <Cookie position={[-11.5, 3.6, PIT.back + 0.8]} size={1.5} />
        <Cookie position={[-2, 4.4, PIT.back + 0.8]} size={1.2} />
        <Cookie position={[9.5, 3.8, PIT.back + 0.8]} size={1.6} />
        <Donut position={[-20, -4.6, -11]} icing={PAINT.candy} />
        <Donut position={[-19.6, -2.4, -11.2]} icing="#7a4326" />
        <Donut position={[-20.2, -0.2, -10.9]} icing={PAINT.sky} />
        <Macaron position={[-18, -4.6, -2]} colour="#b79bff" />
        <Macaron position={[-17.7, -2.2, -2.2]} colour={PAINT.sun} />
        <Macaron position={[18, -4.6, -2]} colour="#8fd8ff" />
        <Macaron position={[17.7, -2.2, -2.2]} colour={PAINT.candy} />
      </Still>
      <TitleBlocks colours={BLOCK_COLOURS} />
      <CandyCane position={[21.5, -PIT.depth, -12]} turn={Math.PI} tilt={0.1} />
      <CandyCane position={[19, -PIT.depth, -9]} turn={0.4} tilt={-0.12} />
      <HotChocolate step={step} />
    </>
  );
}
