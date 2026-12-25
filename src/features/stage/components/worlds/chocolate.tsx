import { Color, Euler } from 'three';

import { wavesOf } from '@/features/stage/lib/flow-drawings';
import type { Part } from '@/features/stage/lib/motion';
import { scatter } from '@/features/stage/lib/scatter';
import { SURFACE, somewhere } from '@/features/stage/lib/surface';

import { Floaters } from './parts/floaters';
import { Flow } from './parts/flow';
import { Splash } from './parts/splash';

const CHOCOLATE = { deep: '#6a3820', middle: '#7a4327', bright: '#a56a42' };
const DROP = '#a9643a';
const drawChocolate = wavesOf(CHOCOLATE);
const MARSHMALLOWS = [new Color('#fffaf2'), new Color('#ffc4dc')];

const FLOATING = Array.from({ length: 44 }, (_, index) => ({
  spot: somewhere(index + 0.35),
  tilt: new Euler(scatter(index) * 3, scatter(index + 0.2) * 3, scatter(index + 0.6) * 3),
  size: 1,
  bounce: 0.4 + scatter(index + 0.9) * 0.6,
  colour: MARSHMALLOWS[index % MARSHMALLOWS.length] ?? new Color(),
}));

/** Hot chocolate that runs down a wall. */
export function ChocolateFall({ size }: { size: [width: number, height: number] }) {
  return <Flow size={size} tile={9} speed={0.07} draw={drawChocolate} />;
}

/** The lake of hot chocolate, which splashes when the wrong platforms land in it. */
export function HotChocolate({ step }: { step: Part['step'] }) {
  return (
    <>
      <group position-y={SURFACE} rotation-x={-Math.PI / 2}>
        <Flow size={[60, 70]} tile={22} speed={0.012} draw={drawChocolate} />
      </group>
      <group position-y={0.2}>
        <Floaters step={step} pieces={FLOATING}>
          <capsuleGeometry args={[0.7, 0.45, 4, 12]} />
        </Floaters>
      </group>
      <Splash step={step} colour={DROP} glow={DROP} />
    </>
  );
}
