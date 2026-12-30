import { useFrame } from '@react-three/fiber';
import { useCallback, useRef } from 'react';
import type { Group } from 'three';

import { GAIN_SHAPE, popOf } from '@/features/stage/lib/gain';
import { drawBoard, fontOf } from '@/features/stage/lib/texture';
import { useClock } from '@/features/stage/lib/use-clock';
import { PAINT } from '@/lib/paint';

import { Billboard } from './billboard';

const SIZE = { width: 340, height: 150 };

const drawGain = (context: CanvasRenderingContext2D, gain: number) => {
  drawBoard(context, SIZE, { inset: 7, radius: 50, line: 12 });

  context.font = fontOf(900, 112);
  context.fillStyle = PAINT.wall;

  context.fillText(`+${gain}`, SIZE.width / 2, SIZE.height / 2 + 6, SIZE.width - 50);
};

export function Gain({
  gain,
  width,
  height,
}: {
  gain: number;
  width: number;
  /** Of its lower edge */
  height: number;
}) {
  const groupRef = useRef<Group>(null);
  const secondsAt = useClock(gain);

  const draw = useCallback(
    (context: CanvasRenderingContext2D) => {
      drawGain(context, gain);
    },
    [gain],
  );

  useFrame(({ clock }) => {
    const pop = popOf(secondsAt(clock.elapsedTime));

    groupRef.current?.scale.setScalar(Math.max(0.001, pop));
  });

  return (
    <group ref={groupRef} position-y={height + width * GAIN_SHAPE.middle} scale={0.001}>
      {gain > 0 && <Billboard size={SIZE} width={width} draw={draw} />}
    </group>
  );
}
