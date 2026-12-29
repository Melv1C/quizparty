import { Color, Euler } from 'three';

import { scatter } from '@/features/stage/lib/scatter';
import { wavesOf } from '@/features/stage/lib/worlds/flow-drawings';
import { somewhere } from '@/features/stage/lib/worlds/surface';

import { Floaters } from './parts/floaters';
import { Flow } from './parts/flow';
import { Lake } from './parts/lake';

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

export function ChocolateFall({ size }: { size: [width: number, height: number] }) {
  return <Flow size={size} tile={9} speed={0.07} draw={drawChocolate} />;
}

export function HotChocolate() {
  return (
    <>
      <Lake tile={22} speed={0.012} draw={drawChocolate} drop={{ colour: DROP, glow: DROP }} />
      <group position-y={0.2}>
        <Floaters pieces={FLOATING}>
          <capsuleGeometry args={[0.7, 0.45, 4, 12]} />
        </Floaters>
      </group>
    </>
  );
}
