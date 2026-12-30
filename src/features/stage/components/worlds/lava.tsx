import { platesOf } from '@/features/stage/lib/worlds/flow-drawings';
import { somewhere } from '@/features/stage/lib/worlds/surface';

import { Flow } from './parts/flow';
import { Lake } from './parts/lake';
import { Puffs } from './parts/puffs';

const LAVA = { deep: '#b8301c', middle: '#ff7a1a', bright: '#ffc02e' };
const drawLava = platesOf(LAVA);

const BUBBLES = Array.from({ length: 36 }, (_, index) => somewhere(index + 0.2));
const SPARKS = Array.from({ length: 40 }, (_, index) => somewhere(index + 0.7));

export function LavaFall({ size }: { size: [width: number, height: number] }) {
  return <Flow size={size} tile={7} speed={0.12} draw={drawLava} glows />;
}

export function Lava() {
  return (
    <>
      <Lake
        tile={14}
        speed={0.02}
        draw={drawLava}
        glows
        drop={{ colour: LAVA.bright, glow: LAVA.middle }}
      />
      <Puffs spots={BUBBLES} size={0.8} rise={0.3} seconds={3} colour={LAVA.bright} />
      <Puffs spots={SPARKS} size={0.13} rise={13} seconds={6} colour={LAVA.bright} />
    </>
  );
}
