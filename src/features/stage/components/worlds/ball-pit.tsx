import { useFrame } from '@react-three/fiber';
import { use, useLayoutEffect, useRef } from 'react';
import { Color, Matrix4, type InstancedMesh } from 'three';

import { FallsContext } from '@/features/stage/lib/fall/falls';
import { PIT } from '@/features/stage/lib/layout';
import type { Part } from '@/features/stage/lib/motion';
import { addGloss } from '@/features/stage/lib/render/shine';
import { scatter } from '@/features/stage/lib/scatter';
import { splashOf } from '@/features/stage/lib/surface';
import { useStepClock } from '@/features/stage/lib/use-step-clock';
import { PAINT } from '@/lib/paint';

const COLOURS = [PAINT.coral, PAINT.sun, PAINT.sky, PAINT.candy, PAINT.leaf, PAINT.grape];
const COLUMNS = 26;
const ROWS = 16;
const GAP = 2.15;
const RADIUS = 1.4;
const SEEN_FROM_ABOVE = 0.6 * Math.PI;
const SHADE = { colour: new Color('#1b2a8f'), amount: 0.42 };

// WARNING: from the front to the back, so that the GPU skips the balls that others hide
const BALLS = Array.from({ length: COLUMNS * ROWS }, (_, index) => {
  const row = ROWS - 1 - Math.floor(index / COLUMNS);

  return {
    x: ((index % COLUMNS) - (COLUMNS - 1) / 2 + scatter(index) * 0.7 + (row % 2) / 2) * GAP,
    y: -PIT.depth + scatter(index + 0.3) * 0.9,
    z: PIT.back + 1 + (row + scatter(index + 0.6) * 0.5) * GAP,
    bounce: scatter(index + 0.9),
    colour: new Color(COLOURS[Math.floor(scatter(index + 0.1) * COLOURS.length)]).lerp(
      SHADE.colour,
      SHADE.amount,
    ),
  };
});

const matrix = new Matrix4();

/** The balls at the bottom of the toy box, which jump when the wrong platforms land in them. */
export function BallPit({ step }: { step: Part['step'] }) {
  const ballsRef = useRef<InstancedMesh>(null);
  const isStillRef = useRef(false);
  const falls = use(FallsContext);
  const secondsAt = useStepClock(step);

  useLayoutEffect(() => {
    for (const [index, { colour }] of BALLS.entries()) {
      ballsRef.current?.setColorAt(index, colour);
    }
  }, []);

  useFrame(({ clock }) => {
    const splash = step === 'reveal' ? splashOf(secondsAt(clock.elapsedTime), falls) : 0;

    if (ballsRef.current === null || (splash === 0 && isStillRef.current)) {
      return;
    }

    for (const [index, { x, y, z, bounce }] of BALLS.entries()) {
      ballsRef.current.setMatrixAt(index, matrix.makeTranslation(x, y + splash * bounce, z));
    }

    ballsRef.current.instanceMatrix.needsUpdate = true;

    isStillRef.current = splash === 0;
  });

  return (
    <instancedMesh
      ref={ballsRef}
      args={[undefined, undefined, BALLS.length]}
      frustumCulled={false}
      renderOrder={1}
    >
      <sphereGeometry args={[RADIUS, 14, 5, 0, 2 * Math.PI, 0, SEEN_FROM_ABOVE]} />
      <meshLambertMaterial onBeforeCompile={addGloss} />
    </instancedMesh>
  );
}
