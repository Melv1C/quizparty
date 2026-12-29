import { useCallback } from 'react';

import { letterOf } from '@/features/game/lib/answer-wording';
import { PLATFORM } from '@/features/stage/lib/platforms';
import { signLines } from '@/features/stage/lib/sign';
import { drawBoard, fontOf, writeLines } from '@/features/stage/lib/texture';
import { PAINT } from '@/lib/paint';

import { Billboard } from './billboard';

const SIZE = { width: 1024, height: 340 };
const LETTER_WIDTH = 230;
const TEXT_WIDTH = SIZE.width - LETTER_WIDTH;

const drawChoice = (
  context: CanvasRenderingContext2D,
  { letter, text, colour }: { letter: string; text: string; colour: string },
) => {
  drawBoard(context, SIZE, {
    inset: 10,
    radius: 60,
    line: 18,
    strip: { colour, size: { width: LETTER_WIDTH, height: SIZE.height } },
  });

  context.fillStyle = PAINT.ink;
  context.font = fontOf(900, 210);

  context.fillText(letter, LETTER_WIDTH / 2 + 5, SIZE.height / 2 + 14);

  context.font = fontOf(800, 126);

  writeLines(context, signLines(text), {
    x: LETTER_WIDTH + TEXT_WIDTH / 2,
    y: SIZE.height / 2 + 8,
    lineHeight: 134,
    maxWidth: TEXT_WIDTH - 60,
  });
};

export function ChoiceBoard({
  choice,
  text,
  colour,
}: {
  choice: number;
  text: string;
  colour: string;
}) {
  const draw = useCallback(
    (context: CanvasRenderingContext2D) => {
      drawChoice(context, { letter: letterOf(choice), text, colour });
    },
    [choice, text, colour],
  );

  return <Billboard size={SIZE} width={PLATFORM.size[0] + 0.3} draw={draw} />;
}
