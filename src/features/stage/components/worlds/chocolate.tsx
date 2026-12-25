import { useFrame } from '@react-three/fiber';
import { useLayoutEffect, useRef } from 'react';
import { Color, Euler, Matrix4, type InstancedMesh } from 'three';

import { wavesOf } from '@/features/stage/lib/flow-drawings';
import { splashOf, type Part } from '@/features/stage/lib/motion';
import { scatter } from '@/features/stage/lib/scatter';
import { SURFACE, somewhere } from '@/features/stage/lib/surface';
import { useStepClock } from '@/features/stage/lib/use-step-clock';

import { Flow } from './flow';
import { Splash } from './splash';

const CHOCOLATE = { deep: '#6a3820', middle: '#7a4327', bright: '#a56a42' };
const DROP = '#a9643a';
const drawChocolate = wavesOf(CHOCOLATE);
const MARSHMALLOWS = [new Color('#fffaf2'), new Color('#ffc4dc')];

const FLOATING = Array.from({ length: 44 }, (_, index) => ({
  spot: somewhere(index + 0.35),
  tilt: new Euler(scatter(index) * 3, scatter(index + 0.2) * 3, scatter(index + 0.6) * 3),
  bounce: 0.4 + scatter(index + 0.9) * 0.6,
  colour: MARSHMALLOWS[index % MARSHMALLOWS.length] ?? new Color(),
}));

const matrix = new Matrix4();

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
      <Marshmallows step={step} />
      <Splash step={step} colour={DROP} glow={DROP} />
    </>
  );
}

function Marshmallows({ step }: { step: Part['step'] }) {
  const marshmallowsRef = useRef<InstancedMesh>(null);
  const secondsAt = useStepClock(step);

  useLayoutEffect(() => {
    for (const [index, { colour }] of FLOATING.entries()) {
      marshmallowsRef.current?.setColorAt(index, colour);
    }
  }, []);

  useFrame(({ clock }) => {
    const splash = step === 'reveal' ? splashOf(secondsAt(clock.elapsedTime)) : 0;

    if (marshmallowsRef.current === null) {
      return;
    }

    for (const [index, { spot, tilt, bounce }] of FLOATING.entries()) {
      const [x, y, z] = spot;
      const bob = Math.sin(clock.elapsedTime * 1.3 + index) * 0.15;

      matrix.makeRotationFromEuler(tilt).setPosition(x, y + 0.2 + bob + splash * bounce, z);

      marshmallowsRef.current.setMatrixAt(index, matrix);
    }

    marshmallowsRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh
      ref={marshmallowsRef}
      args={[undefined, undefined, FLOATING.length]}
      frustumCulled={false}
    >
      <capsuleGeometry args={[0.7, 0.45, 4, 12]} />
      <meshLambertMaterial />
    </instancedMesh>
  );
}
