import { useFrame } from '@react-three/fiber';
import { useCallback, useRef } from 'react';
import { MathUtils, type Group } from 'three';

import { RISE_DELAY, type Part } from '@/features/stage/lib/motion';
import { signLines } from '@/features/stage/lib/sign';
import { fontOf, writeLines } from '@/features/stage/lib/texture';
import { useStepClock } from '@/features/stage/lib/use-step-clock';
import { PAINT } from '@/lib/paint';

import { Billboard } from './billboard';

const SIZE = { width: 768, height: 320 };
const WIDTH = 3.7;
const HEIGHT = 4.2;
const LIFT_SECONDS = 0.5;

const drawSign = (context: CanvasRenderingContext2D, text: string, isRight: boolean) => {
  context.beginPath();

  context.roundRect(10, 10, SIZE.width - 20, SIZE.height - 20, 50);

  context.fillStyle = isRight ? PAINT.leaf : '#ffffff';

  context.fill();

  context.lineWidth = 16;
  context.strokeStyle = PAINT.ink;

  context.stroke();

  context.font = fontOf(800, 108);
  context.fillStyle = PAINT.ink;

  writeLines(context, signLines(text), {
    x: SIZE.width / 2,
    y: SIZE.height / 2 + 6,
    lineHeight: 120,
    maxWidth: SIZE.width - 70,
  });
};

/** The answer of a player, lifted above their head. It lights up when it is right. Otherwise it sinks with them, and stays down. */
export function Sign({
  step,
  text,
  isRight,
  fallsAt,
}: {
  step: Part['step'];
  text: string;
  isRight: boolean;
  /** In seconds after the first tremor: null when its player is safe */
  fallsAt: number | null;
}) {
  const groupRef = useRef<Group>(null);
  const secondsAt = useStepClock('lift');
  const secondsInStepAt = useStepClock(step);

  const draw = useCallback(
    (context: CanvasRenderingContext2D) => {
      drawSign(context, text, isRight);
    },
    [text, isRight],
  );

  useFrame(({ clock }) => {
    const lift = MathUtils.smoothstep(secondsAt(clock.elapsedTime), 0, LIFT_SECONDS);

    groupRef.current?.position.setY(HEIGHT * lift);

    const isSunk =
      step === 'reveal' &&
      fallsAt !== null &&
      secondsInStepAt(clock.elapsedTime) >= fallsAt + RISE_DELAY;

    groupRef.current?.scale.setScalar(isSunk ? 0.001 : Math.max(0.01, lift));
  });

  return (
    <group ref={groupRef} scale={0.01}>
      <Billboard size={SIZE} width={WIDTH} draw={draw} />
    </group>
  );
}
