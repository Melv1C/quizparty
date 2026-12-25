import { useFrame } from '@react-three/fiber';
import { useCallback, useRef } from 'react';
import type { Group } from 'three';

import { popOf } from '@/features/stage/lib/gain';
import type { Part } from '@/features/stage/lib/motion';
import { fontOf } from '@/features/stage/lib/texture';
import { useStepClock } from '@/features/stage/lib/use-step-clock';
import { PAINT } from '@/lib/paint';

import { Billboard } from './billboard';

const SIZE = { width: 340, height: 150 };

const drawGain = (context: CanvasRenderingContext2D, gain: number) => {
  context.beginPath();

  context.roundRect(7, 7, SIZE.width - 14, SIZE.height - 14, 50);

  context.fillStyle = '#ffffff';

  context.fill();

  context.lineWidth = 12;
  context.strokeStyle = PAINT.ink;

  context.stroke();

  context.font = fontOf(900, 112);
  context.fillStyle = PAINT.wall;

  context.fillText(`+${gain}`, SIZE.width / 2, SIZE.height / 2 + 6, SIZE.width - 50);
};

/** The points a player just won, which pop up once the scene has shown who is right. */
export function Gain({
  gain,
  step,
  width,
  height,
}: {
  gain: number;
  step: Part['step'];
  width: number;
  /** Of its lower edge */
  height: number;
}) {
  const groupRef = useRef<Group>(null);
  const secondsAt = useStepClock(step);
  const secondsWithGainAt = useStepClock(String(gain));

  const draw = useCallback(
    (context: CanvasRenderingContext2D) => {
      drawGain(context, gain);
    },
    [gain],
  );

  useFrame(({ clock }) => {
    const pop = popOf(secondsAt(clock.elapsedTime), secondsWithGainAt(clock.elapsedTime));

    groupRef.current?.scale.setScalar(Math.max(0.001, pop));
  });

  return (
    <group ref={groupRef} position-y={height + width * 0.2} scale={0.001}>
      {step === 'reveal' && gain > 0 && <Billboard size={SIZE} width={width} draw={draw} />}
    </group>
  );
}
