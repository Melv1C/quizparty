import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import { MathUtils, type Group } from 'three';

import { signLines } from '@/features/stage/lib/sign';
import { drawTexture, useDisposal } from '@/features/stage/lib/texture';
import { useStepClock } from '@/features/stage/lib/use-step-clock';

const SIZE = { width: 768, height: 320 };
const WIDTH = 3.7;
const HEIGHT = 4.2;
const LIFT_SECONDS = 0.5;

const INK = '#1c1a2e';
const LIGHT = '#1fd673';

const drawSign = (text: string, isRight: boolean) =>
  drawTexture(SIZE, context => {
    const lines = signLines(text);

    context.beginPath();

    context.roundRect(10, 10, SIZE.width - 20, SIZE.height - 20, 50);

    context.fillStyle = isRight ? LIGHT : '#ffffff';

    context.fill();

    context.lineWidth = 16;
    context.strokeStyle = INK;

    context.stroke();

    context.font = "800 108px 'Rubik Variable', sans-serif";
    context.fillStyle = INK;

    for (const [index, line] of lines.entries()) {
      const y = SIZE.height / 2 + (index - (lines.length - 1) / 2) * 120;

      context.fillText(line, SIZE.width / 2, y + 6, SIZE.width - 70);
    }
  });

/** The answer of a player, lifted above their head. It lights up when it is right. */
export function Sign({ text, isRight }: { text: string; isRight: boolean }) {
  const texture = useMemo(() => drawSign(text, isRight), [text, isRight]);
  const groupRef = useRef<Group>(null);
  const secondsAt = useStepClock('lift');

  useDisposal(texture);

  useFrame(({ clock }) => {
    const lift = MathUtils.smoothstep(secondsAt(clock.elapsedTime), 0, LIFT_SECONDS);

    groupRef.current?.position.setY(HEIGHT * lift);

    groupRef.current?.scale.setScalar(Math.max(0.01, lift));
  });

  return (
    <group ref={groupRef} scale={0.01}>
      <sprite scale={[WIDTH, (WIDTH * SIZE.height) / SIZE.width, 1]}>
        <spriteMaterial map={texture} depthTest={false} toneMapped={false} />
      </sprite>
    </group>
  );
}
