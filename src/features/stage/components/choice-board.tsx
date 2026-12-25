import { useCallback } from 'react';

import { letterOf } from '@/features/game/lib/wording';
import { signLines } from '@/features/stage/lib/sign';
import { fontOf, writeLines } from '@/features/stage/lib/texture';
import { PAINT } from '@/lib/paint';

import { Billboard } from './billboard';

const SIZE = { width: 1024, height: 340 };
const LETTER_WIDTH = 230;
const TEXT_WIDTH = SIZE.width - LETTER_WIDTH;

const drawBoard = (
  context: CanvasRenderingContext2D,
  { letter, text, colour }: { letter: string; text: string; colour: string },
) => {
  context.beginPath();

  context.roundRect(10, 10, SIZE.width - 20, SIZE.height - 20, 60);

  context.fillStyle = '#ffffff';

  context.fill();

  context.save();

  context.clip();

  context.fillStyle = colour;

  context.fillRect(0, 0, LETTER_WIDTH, SIZE.height);

  context.restore();

  context.lineWidth = 18;
  context.strokeStyle = PAINT.ink;

  context.stroke();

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

/** The board that hangs on the front of a platform, with the letter and the words of its choice. */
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
      drawBoard(context, { letter: letterOf(choice), text, colour });
    },
    [choice, text, colour],
  );

  return <Billboard size={SIZE} width={6.3} draw={draw} />;
}
