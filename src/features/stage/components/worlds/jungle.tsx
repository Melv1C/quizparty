import { Still } from '@/features/stage/components/still';
import { platesOf } from '@/features/stage/lib/flow-drawings';
import { PIT } from '@/features/stage/lib/layout';
import type { Part } from '@/features/stage/lib/motion';
import { scatter } from '@/features/stage/lib/scatter';
import { SURFACE, somewhere } from '@/features/stage/lib/surface';
import { PAINT } from '@/lib/paint';

import { Eyes, Foliage } from './foliage';
import { Aside } from './parts/aside';
import { Flow } from './parts/flow';
import { Puffs } from './parts/puffs';
import { Splash } from './parts/splash';
import { TitleBlocks } from './parts/title-blocks';
import { Flower, Leaves, LilyPad, PalmTree } from './plants';

const WATER = { deep: '#1c9fc4', middle: '#3dbbd8', bright: '#a6ecf2' };
const drawWater = platesOf(WATER);
const FOAM = '#f2feff';
const FIREFLY = '#fff2a0';

const FALL = { height: 16, z: PIT.back + 2.6 };
const FALLS = [-17, 17];

const BLOCK_COLOURS = [PAINT.sun, PAINT.coral, PAINT.candy, PAINT.grape];

const FOAM_SPOTS = FALLS.flatMap(x =>
  Array.from(
    { length: 9 },
    (_, index) =>
      [x + (index - 4) * 0.55, SURFACE, FALL.z + 0.3 + scatter(index + x)] satisfies [
        number,
        number,
        number,
      ],
  ),
);

const FIREFLIES = Array.from({ length: 36 }, (_, index) => somewhere(index + 0.7));

/** A river in a toy jungle: the bushes and what lives in them, and the water below. */
export function Jungle({ step }: { step: Part['step'] }) {
  return (
    <>
      <Foliage />
      {FALLS.map(x => (
        <group key={x} position={[x, SURFACE + FALL.height / 2, FALL.z]}>
          <Flow size={[4.2, FALL.height]} tile={7} speed={0.22} draw={drawWater} />
        </group>
      ))}
      <Puffs spots={FOAM_SPOTS} size={0.9} rise={0.7} seconds={1.6} colour={FOAM} isLit />
      <Still>
        <Plants />
      </Still>
      {([-1, 1] as const).map(side => (
        <Aside key={side} side={side}>
          <Still>
            <PalmTree position={[side * 20, -PIT.depth, -11]} lean={side * -2} />
          </Still>
        </Aside>
      ))}
      <Eyes position={[-10.5, 2.6, PIT.back + 2.6]} />
      <Eyes position={[4.5, 4.2, PIT.back + 2.6]} />
      <Eyes position={[12, 1.8, PIT.back + 2.6]} />
      <Eyes position={[-22.8, 2.4, PIT.back + 3]} />
      <Eyes position={[23, 3.8, PIT.back + 3]} />
      <TitleBlocks colours={BLOCK_COLOURS} />
      <group position-y={SURFACE} rotation-x={-Math.PI / 2}>
        <Flow size={[60, 70]} tile={16} speed={0.03} draw={drawWater} />
      </group>
      <Puffs spots={FIREFLIES} size={0.13} rise={9} seconds={8} colour={FIREFLY} />
      <Splash step={step} colour={WATER.bright} glow={WATER.middle} />
    </>
  );
}

function Plants() {
  return (
    <>
      {[-1, 1].map(side => (
        <group key={side}>
          <group position={[side * 22, SURFACE, -5]}>
            <Leaves count={9} length={5} rise={0.8} />
          </group>
          <group position={[side * 20, SURFACE, 4]}>
            <Leaves count={9} length={4.4} rise={0.8} />
          </group>
        </group>
      ))}
      <Flower position={[-13, 4.4, PIT.back + 2.4]} size={1.3} colour={PAINT.candy} />
      <Flower position={[-3.5, 3, PIT.back + 2.4]} size={1.1} colour={PAINT.coral} />
      <Flower position={[9, 5.4, PIT.back + 2.4]} size={1.3} colour={PAINT.grape} />
      <LilyPad position={[-15, SURFACE + 0.1, -2]} size={1.9} />
      <LilyPad position={[-12, SURFACE + 0.1, 3.5]} size={1.4} />
      <LilyPad position={[14, SURFACE + 0.1, -1]} size={1.6} />
      <LilyPad position={[12.5, SURFACE + 0.1, 5]} size={2} />
      <LilyPad position={[-3, SURFACE + 0.1, -13]} size={1.5} />
      <LilyPad position={[7, SURFACE + 0.1, -14]} size={1.8} />
    </>
  );
}
