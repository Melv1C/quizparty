import { platesOf } from '@/features/stage/lib/flow-drawings';
import type { Part } from '@/features/stage/lib/motion';
import { SURFACE, somewhere } from '@/features/stage/lib/surface';

import { Flow } from './parts/flow';
import { Puffs } from './parts/puffs';
import { Splash } from './parts/splash';

const LAVA = { deep: '#b8301c', middle: '#ff7a1a', bright: '#ffc02e' };
const drawLava = platesOf(LAVA);

const BUBBLES = Array.from({ length: 36 }, (_, index) => somewhere(index + 0.2));
const SPARKS = Array.from({ length: 40 }, (_, index) => somewhere(index + 0.7));

/** Lava that runs down a wall. */
export function LavaFall({ size }: { size: [width: number, height: number] }) {
  return <Flow size={size} tile={7} speed={0.12} draw={drawLava} glows />;
}

/** The lake of lava at the bottom of the crater, which splashes when the wrong platforms land in it. */
export function Lava({ step }: { step: Part['step'] }) {
  return (
    <>
      <group position-y={SURFACE} rotation-x={-Math.PI / 2}>
        <Flow size={[60, 70]} tile={14} speed={0.02} draw={drawLava} glows />
      </group>
      <Puffs spots={BUBBLES} size={0.8} rise={0.3} seconds={3} colour={LAVA.bright} />
      <Puffs spots={SPARKS} size={0.13} rise={13} seconds={6} colour={LAVA.bright} />
      <Splash step={step} colour={LAVA.bright} glow={LAVA.middle} />
    </>
  );
}
