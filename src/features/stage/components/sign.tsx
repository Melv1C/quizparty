import { useFrame } from '@react-three/fiber';
import { useCallback, useRef } from 'react';
import { MathUtils, type Group } from 'three';

import { RISE_DELAY } from '@/features/stage/lib/fall/plunge';
import { signLines } from '@/features/stage/lib/sign';
import { drawBoard, fontOf, writeLines } from '@/features/stage/lib/texture';
import { useClock, useFallClock } from '@/features/stage/lib/use-clock';
import { PAINT } from '@/lib/paint';

import { Billboard } from './billboard';

const SIZE = { width: 768, height: 320 };
const WIDTH = 3.7;
const HEIGHT = 4.2;
const LIFT_SECONDS = 0.5;

const drawSign = (context: CanvasRenderingContext2D, text: string, isRight: boolean) => {
  drawBoard(context, SIZE, {
    inset: 10,
    radius: 50,
    line: 16,
    ...(isRight && { board: PAINT.leaf }),
  });

  context.font = fontOf(800, 108);
  context.fillStyle = PAINT.ink;

  writeLines(context, signLines(text), {
    x: SIZE.width / 2,
    y: SIZE.height / 2 + 6,
    lineHeight: 120,
    maxWidth: SIZE.width - 70,
  });
};

export function Sign({
  text,
  isRight,
  fallsAt,
}: {
  text: string;
  isRight: boolean;
  /** In seconds after the first tremor: null when its player is safe */
  fallsAt: number | null;
}) {
  const groupRef = useRef<Group>(null);
  const secondsAt = useClock();
  const lateAt = useFallClock(fallsAt);

  const draw = useCallback(
    (context: CanvasRenderingContext2D) => {
      drawSign(context, text, isRight);
    },
    [text, isRight],
  );

  useFrame(({ clock }) => {
    const lift = MathUtils.smoothstep(secondsAt(clock.elapsedTime), 0, LIFT_SECONDS);

    groupRef.current?.position.setY(HEIGHT * lift);

    const isSunk = lateAt(clock.elapsedTime) >= RISE_DELAY;

    groupRef.current?.scale.setScalar(isSunk ? 0.001 : Math.max(0.01, lift));
  });

  return (
    <group ref={groupRef} scale={0.01}>
      <Billboard size={SIZE} width={WIDTH} draw={draw} />
    </group>
  );
}
