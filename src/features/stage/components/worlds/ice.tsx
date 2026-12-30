import { Color, Euler } from 'three';

import { Still } from '@/features/stage/components/still';
import { PIT } from '@/features/stage/lib/platforms';
import { scatter } from '@/features/stage/lib/scatter';
import { wavesOf } from '@/features/stage/lib/worlds/flow-drawings';
import { SURFACE, somewhere } from '@/features/stage/lib/worlds/surface';
import { PAINT } from '@/lib/paint';

import { Aurora } from './aurora';
import { Floaters } from './parts/floaters';
import { Lake } from './parts/lake';
import { Puffs } from './parts/puffs';
import { RockWalls } from './parts/rock-walls';
import { TitleBlocks } from './parts/title-blocks';
import { Igloo, Penguin } from './polar-life';

const ICE = { dark: '#7fbdec', light: '#e6f6ff', low: '#3b86cf' };
const WATER = { deep: '#1d5fa8', middle: '#2a73bf', bright: '#5fa6e3' };
const drawWater = wavesOf(WATER);
const DROP = '#c4e8ff';
const SNOW = '#ffffff';

const CLIFF_HEIGHT = 10;

const BLOCK_COLOURS = [PAINT.coral, PAINT.sun, PAINT.candy, PAINT.grape];

const FLOES = Array.from({ length: 26 }, (_, index) => ({
  spot: somewhere(index + 0.15),
  tilt: new Euler(0, scatter(index) * 6, 0),
  size: 0.9 + scatter(index + 0.55) * 1.5,
  bounce: 0.15 + scatter(index + 0.9) * 0.3,
  colour: new Color(SNOW),
}));

const ICEBERGS = Array.from({ length: 9 }, (_, index) => ({
  x: (index - 4) * 7.5 + scatter(index) * 3,
  height: 8 + scatter(index + 0.3) * 7,
  width: 4 + scatter(index + 0.7) * 2.5,
}));

const SNOWFLAKES = Array.from({ length: 70 }, (_, index) => {
  const [x, , z] = somewhere(index + 0.45);

  return [x, 11, z] satisfies [number, number, number];
});

export function Ice() {
  return (
    <>
      <group position={[0, 6, PIT.back - 14]}>
        <Aurora size={[90, 15]} />
      </group>
      <Still>
        {ICEBERGS.map(({ x, height, width }) => (
          <mesh key={x} position={[x, height / 2 - PIT.depth, PIT.back - 7]} rotation-y={x}>
            <coneGeometry args={[width, height, 5]} />
            <meshLambertMaterial color={ICE.dark} flatShading />
          </mesh>
        ))}
        <RockWalls height={CLIFF_HEIGHT} colours={ICE} />
      </Still>
      <TitleBlocks colours={BLOCK_COLOURS} />
      <Banks />
      <Lake tile={18} speed={0.02} draw={drawWater} drop={{ colour: DROP, glow: WATER.middle }} />
      <Floaters pieces={FLOES}>
        <cylinderGeometry args={[1, 1.1, 0.4, 7]} />
      </Floaters>
      <Puffs spots={SNOWFLAKES} size={0.12} rise={-17} seconds={9} colour={SNOW} />
    </>
  );
}

const BANK_TOP = SURFACE + 0.8;

function Banks() {
  return (
    <>
      <Still>
        {[
          { x: -20, z: -11, radius: 5.6 },
          { x: 20, z: -11, radius: 5.2 },
          { x: -18.5, z: -1.5, radius: 3 },
          { x: 18.5, z: -1.5, radius: 3 },
        ].map(({ x, z, radius }) => (
          <mesh key={`${x} ${z}`} position={[x, BANK_TOP - 0.7, z]} rotation-y={x}>
            <cylinderGeometry args={[radius, radius + 0.4, 1.4, 9]} />
            <meshLambertMaterial color={SNOW} flatShading />
          </mesh>
        ))}
        <Igloo position={[-20, BANK_TOP, -11.5]} turn={0.5} />
      </Still>
      <Penguin position={[-19.3, BANK_TOP, -1.4]} size={1.5} turn={0.7} />
      <Penguin position={[-17.4, BANK_TOP, -0.6]} size={1.1} turn={0.4} />
      <Penguin position={[18.4, BANK_TOP, -1.2]} size={1.6} turn={-0.6} />
      <Penguin position={[17.6, BANK_TOP, -12.5]} size={1.5} turn={-0.3} />
      <Penguin position={[19.6, BANK_TOP, -10.6]} size={1.8} turn={-0.6} />
      <Penguin position={[22, BANK_TOP, -12]} size={1.4} turn={-0.7} />
    </>
  );
}
