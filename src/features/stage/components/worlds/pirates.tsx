import { Color, Euler } from 'three';

import { Still } from '@/features/stage/components/still';
import { wavesOf } from '@/features/stage/lib/flow-drawings';
import { PIT } from '@/features/stage/lib/layout';
import type { Part } from '@/features/stage/lib/motion';
import { scatter } from '@/features/stage/lib/scatter';
import { SURFACE, somewhere } from '@/features/stage/lib/surface';
import { useDrawnTexture } from '@/features/stage/lib/texture';
import { PAINT } from '@/lib/paint';

import { Aside } from './parts/aside';
import { Floaters } from './parts/floaters';
import { Flow } from './parts/flow';
import { Splash } from './parts/splash';
import { TitleBlocks } from './parts/title-blocks';
import { PirateShip } from './pirate-ship';
import { PalmTree } from './plants';
import { Island, SharkFin, TreasureChest } from './treasure';

const SEA = { deep: '#0d8a8f', middle: '#17a09f', bright: '#7fe0cf' };
const drawSea = wavesOf(SEA);

const BLOCK_COLOURS = [PAINT.sun, PAINT.sky, PAINT.coral, PAINT.candy];

const BARRELS = Array.from({ length: 15 }, (_, index) => ({
  spot: somewhere(index + 0.62),
  tilt: new Euler(Math.PI / 2 + (scatter(index) - 0.5), 0, scatter(index + 0.2) * 6),
  size: 0.9 + scatter(index + 0.4) * 0.3,
  bounce: 0.4 + scatter(index + 0.9) * 0.6,
  colour: new Color('#ffffff'),
}));

const TILE = { width: 128, height: 64 };

const drawBarrel = (context: CanvasRenderingContext2D) => {
  for (let plank = 0; plank < 8; plank += 1) {
    context.fillStyle = plank % 2 === 0 ? '#a8683a' : '#95592f';

    context.fillRect(plank * 16, 0, 16, 64);
  }

  context.fillStyle = '#4a4560';

  context.fillRect(0, 10, 128, 7);

  context.fillRect(0, 47, 128, 7);
};

function Barrels({ step }: { step: Part['step'] }) {
  const barrel = useDrawnTexture(TILE, drawBarrel);

  return (
    <Floaters step={step} pieces={BARRELS} map={barrel}>
      <cylinderGeometry args={[0.85, 0.85, 2.2, 16]} />
    </Floaters>
  );
}

/** The open sea beside a pirate ship: islands, a treasure, and sharks between the barrels. */
export function Pirates({ step }: { step: Part['step'] }) {
  return (
    <>
      <Still>
        <group position-z={PIT.back - 1}>
          <PirateShip />
        </group>
      </Still>
      <Aside side={-1}>
        <Still>
          <Island position={[-20, -10]} radius={5.4} />
          <PalmTree position={[-22.5, SURFACE + 0.6, -12]} lean={-1.4} />
          <PalmTree position={[-18.5, SURFACE + 0.4, -9.5]} lean={1.4} />
        </Still>
      </Aside>
      <Aside side={1}>
        <Still>
          <Island position={[20, -10]} radius={5.4} />
          <TreasureChest position={[19.6, SURFACE + 0.9, -9.6]} turn={-0.45} />
        </Still>
      </Aside>
      <TitleBlocks colours={BLOCK_COLOURS} />
      <SharkFin position={[-18, -1.5]} radius={2} seconds={9} />
      <SharkFin position={[16, 0.5]} radius={3} seconds={11} />
      <SharkFin position={[-3.5, -14]} radius={1.8} seconds={8} />
      <group position-y={SURFACE} rotation-x={-Math.PI / 2}>
        <Flow size={[300, 300]} tile={18} speed={0.025} draw={drawSea} />
      </group>
      <Barrels step={step} />
      <Splash step={step} colour="#c9f7ee" glow={SEA.middle} />
    </>
  );
}
