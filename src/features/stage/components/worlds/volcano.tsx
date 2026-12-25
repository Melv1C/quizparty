import { useMemo } from 'react';
import { BufferAttribute, Color, DoubleSide, PlaneGeometry } from 'three';

import { PIT } from '@/features/stage/lib/layout';
import type { Part } from '@/features/stage/lib/motion';
import { scatter } from '@/features/stage/lib/scatter';
import { PAINT } from '@/lib/paint';

import { Lava, LavaFlow } from './lava';
import { Puffs } from './puffs';
import { TitleBlocks } from './title-blocks';

const ROCK = { dark: '#4a3850', light: '#7a5a72', glow: '#ff6a2a' };
const SMOKE = '#ffe3d0';

const WALL_HEIGHT = 16;
const WALL_Y = WALL_HEIGHT / 2 - PIT.depth - 2;
const SIDE = 27;
const FRONT = 14;
const BUMP = 2.2;

const BLOCK_COLOURS = [PAINT.coral, PAINT.sun, PAINT.candy, PAINT.grape];

const rockWall = (width: number) => {
  const geometry = new PlaneGeometry(width, WALL_HEIGHT, Math.round(width / 3), 5);
  const { position } = geometry.attributes;
  const colours = new Float32Array((position?.count ?? 0) * 3);
  const glow = new Color(ROCK.glow);

  for (let index = 0; index < (position?.count ?? 0); index += 1) {
    const height = (position?.getY(index) ?? 0) / WALL_HEIGHT + 0.5;

    position?.setZ(index, scatter(index + width) * BUMP);

    new Color(ROCK.dark)
      .lerp(new Color(ROCK.light), scatter(index + 0.5))
      .lerp(glow, Math.max(0, 0.9 - height * 1.9))
      .toArray(colours, index * 3);
  }

  geometry.setAttribute('color', new BufferAttribute(colours, 3));

  return geometry;
};

function RockWall({ width }: { width: number }) {
  const geometry = useMemo(() => rockWall(width), [width]);

  return (
    <mesh renderOrder={2} geometry={geometry}>
      <meshLambertMaterial vertexColors flatShading side={DoubleSide} />
    </mesh>
  );
}

const RIM = Array.from({ length: 34 }, (_, index) => {
  const size = 1.5 + scatter(index + 0.3) * 1.3;
  const along = index < 18 ? (index - 8.5) * 3.2 : (index - 26) * 4.2;

  return {
    size,
    turn: scatter(index) * 3,
    x: index < 18 ? along : (index % 2 === 0 ? -1 : 1) * SIDE,
    z: index < 18 ? PIT.back - 0.5 : along,
  };
});

/** The crater of a toy volcano: its rocks, the lava that runs down them, and the lake below. */
export function Volcano({ step }: { step: Part['step'] }) {
  return (
    <>
      <group position={[0, WALL_Y, PIT.back - 1]}>
        <RockWall width={2 * SIDE} />
        {[-17, 17].map(x => (
          <group key={x} position={[x, 0, BUMP]}>
            <LavaFlow size={[3.4, WALL_HEIGHT]} tile={7} speed={0.12} />
          </group>
        ))}
      </group>
      {[-1, 1].map(side => (
        <group
          key={side}
          position={[side * SIDE, WALL_Y, (PIT.back + FRONT) / 2]}
          rotation-y={(-side * Math.PI) / 2}
        >
          <RockWall width={FRONT - PIT.back + 2} />
        </group>
      ))}
      {RIM.map(({ x, z, size, turn }) => (
        <mesh key={`${x} ${z}`} position={[x, WALL_Y + WALL_HEIGHT / 2, z]} rotation-y={turn}>
          <dodecahedronGeometry args={[size]} />
          <meshLambertMaterial color={ROCK.dark} flatShading />
        </mesh>
      ))}
      <TitleBlocks colours={BLOCK_COLOURS} />
      <SmokingCone position={[-19, -PIT.depth, -11]} />
      <SmokingCone position={[19, -PIT.depth, -11]} />
      <Lava step={step} />
    </>
  );
}

const CONE = { height: 5, top: 1.4, bottom: 4.2 };

const SMOKE_SPOTS = Array.from(
  { length: 7 },
  (_, index) =>
    [(scatter(index) - 0.5) * 1.6, CONE.height, (scatter(index + 0.5) - 0.5) * 1.6] satisfies [
      number,
      number,
      number,
    ],
);

function SmokingCone({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position-y={CONE.height / 2}>
        <cylinderGeometry args={[CONE.top, CONE.bottom, CONE.height, 9]} />
        <meshLambertMaterial color={ROCK.light} flatShading />
      </mesh>
      <mesh position-y={CONE.height} scale-y={0.45}>
        <sphereGeometry args={[CONE.top * 1.12, 16, 10]} />
        <meshBasicMaterial color={ROCK.glow} />
      </mesh>
      <Puffs spots={SMOKE_SPOTS} size={0.9} rise={5} seconds={5} colour={SMOKE} />
    </group>
  );
}
