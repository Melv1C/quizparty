import { useFrame } from '@react-three/fiber';
import { useCallback, useRef, type ReactNode } from 'react';
import { MathUtils, type Group } from 'three';

import { Billboard } from '@/features/stage/components/billboard';
import type { Part } from '@/features/stage/lib/motion';
import { fontOf, writeLines } from '@/features/stage/lib/texture';
import { useStepClock } from '@/features/stage/lib/use-step-clock';
import { PAINT } from '@/lib/paint';

const SIZE = { width: 640, height: 300 };
const TAG = { width: 640, height: 150 };

const splits = (words: string[], lines: number): string[][] => {
  if (lines === 1) {
    return [[words.join(' ')]];
  }

  return words
    .slice(0, -1)
    .flatMap((_, cut) =>
      splits(words.slice(cut + 1), lines - 1).map(rest => [
        words.slice(0, cut + 1).join(' '),
        ...rest,
      ]),
    );
};

/** The lines that let the text be the biggest: today's signs cut some texts of 26 characters. */
const fit = (context: CanvasRenderingContext2D, text: string) => {
  context.font = fontOf(800, 100);

  const options = [1, 2, 3]
    .flatMap(count => splits(text.split(' '), count))
    .map(lines => {
      const widest = Math.max(...lines.map(line => context.measureText(line).width));

      return { lines, size: Math.min((100 * 560) / widest, 205 / lines.length, 120) };
    });

  return options.reduce((best, option) => (option.size > best.size ? option : best));
};

/** What a block proposes, with the letter that finds it again on a phone. */
export function Board({
  letter,
  text,
  colour,
  width,
}: {
  letter: string;
  text: string;
  colour: string;
  width: number;
}) {
  const draw = useCallback(
    (context: CanvasRenderingContext2D) => {
      context.beginPath();

      context.roundRect(8, 8, SIZE.width - 16, SIZE.height - 16, 46);

      context.fillStyle = '#ffffff';

      context.fill();

      context.save();

      context.clip();

      context.fillStyle = colour;

      context.fillRect(0, 0, SIZE.width, 84);

      context.restore();

      context.lineWidth = 14;
      context.strokeStyle = PAINT.ink;

      context.stroke();

      context.fillStyle = PAINT.ink;
      context.font = fontOf(900, 80);

      context.fillText(letter, SIZE.width / 2, 50);

      const { lines, size } = fit(context, text);

      context.font = fontOf(800, size);

      writeLines(context, lines, { x: SIZE.width / 2, y: 190, lineHeight: size, maxWidth: 590 });
    },
    [letter, text, colour],
  );

  return <Billboard size={SIZE} width={width} draw={draw} />;
}

/** Who lied, stamped over the board just before it falls. */
export function Signature({
  step,
  at,
  text,
  isTrue,
  width,
  lasts = Infinity,
}: {
  step: Part['step'];
  at: number;
  /** In seconds, for a name that does not fall with its block */
  lasts?: number;
  text: string;
  isTrue: boolean;
  width: number;
}) {
  const groupRef = useRef<Group>(null);
  const secondsAt = useStepClock(step);

  const draw = useCallback(
    (context: CanvasRenderingContext2D) => {
      context.beginPath();

      context.roundRect(8, 8, TAG.width - 16, TAG.height - 16, 60);

      context.fillStyle = isTrue ? PAINT.leaf : PAINT.ink;

      context.fill();

      context.lineWidth = 12;
      context.strokeStyle = isTrue ? PAINT.ink : '#ffffff';

      context.stroke();

      context.font = fontOf(900, 88);
      context.fillStyle = isTrue ? PAINT.ink : PAINT.sun;

      context.fillText(text, TAG.width / 2, TAG.height / 2 + 6, TAG.width - 70);
    },
    [text, isTrue],
  );

  useFrame(({ clock }) => {
    const late = secondsAt(clock.elapsedTime) - at;
    const progress = late > lasts ? 0 : Math.min(1, late / 0.25);
    const isShown = step === 'reveal' && progress > 0;

    groupRef.current?.scale.setScalar(
      isShown ? progress + Math.sin(progress * Math.PI) * 0.5 : 0.001,
    );
  });

  return (
    <group ref={groupRef} scale={0.001}>
      <Billboard size={TAG} width={width} draw={draw} />
    </group>
  );
}

/** Grows while the spotlight is on it. */
export function Lit({
  step,
  isLitAt,
  children,
}: {
  step: Part['step'];
  isLitAt: (seconds: number) => boolean;
  children: ReactNode;
}) {
  const groupRef = useRef<Group>(null);
  const secondsAt = useStepClock(step);

  useFrame(({ clock }, delta) => {
    const isLit = step === 'reveal' && isLitAt(secondsAt(clock.elapsedTime));
    const scale = groupRef.current?.scale.x ?? 1;

    groupRef.current?.scale.setScalar(MathUtils.damp(scale, isLit ? 1.22 : 1, 16, delta));
  });

  return <group ref={groupRef}>{children}</group>;
}
