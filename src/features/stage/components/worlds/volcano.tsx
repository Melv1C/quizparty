import { Still } from '@/features/stage/components/still';
import { PIT } from '@/features/stage/lib/platforms';
import { scatter } from '@/features/stage/lib/scatter';
import { WALL, wallTopOf } from '@/features/stage/lib/worlds/walls';
import { PAINT } from '@/lib/paint';

import { Lava, LavaFall } from './lava';
import { Puffs } from './parts/puffs';
import { RockWalls } from './parts/rock-walls';
import { TitleBlocks } from './parts/title-blocks';

const ROCK = { dark: '#4a3850', light: '#7a5a72', low: '#ff6a2a' };
const SMOKE = '#ffe3d0';

const WALL_TOP = wallTopOf(WALL.height);

const BLOCK_COLOURS = [PAINT.coral, PAINT.sun, PAINT.candy, PAINT.grape];

const RIM = Array.from({ length: 34 }, (_, index) => {
  const size = 1.5 + scatter(index + 0.3) * 1.3;
  const along = index < 18 ? (index - 8.5) * 3.2 : (index - 26) * 4.2;

  return {
    size,
    turn: scatter(index) * 3,
    x: index < 18 ? along : (index % 2 === 0 ? -1 : 1) * WALL.side,
    z: index < 18 ? PIT.back - 0.5 : along,
  };
});

export function Volcano() {
  return (
    <>
      <Still>
        <RockWalls colours={ROCK}>
          {[-17, 17].map(x => (
            <group key={x} position-x={x}>
              <LavaFall size={[3.4, WALL.height]} />
            </group>
          ))}
        </RockWalls>
        {RIM.map(({ x, z, size, turn }) => (
          <mesh key={`${x} ${z}`} position={[x, WALL_TOP, z]} rotation-y={turn}>
            <dodecahedronGeometry args={[size]} />
            <meshLambertMaterial color={ROCK.dark} flatShading />
          </mesh>
        ))}
      </Still>
      <TitleBlocks colours={BLOCK_COLOURS} />
      <SmokingCone position={[-19, -PIT.depth, -11]} />
      <SmokingCone position={[19, -PIT.depth, -11]} />
      <Lava />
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
        <meshBasicMaterial color={ROCK.low} />
      </mesh>
      <Puffs spots={SMOKE_SPOTS} size={0.9} rise={5} seconds={5} colour={SMOKE} />
    </group>
  );
}
