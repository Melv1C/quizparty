import { useMemo } from 'react';

import { letterOf } from '@/features/game/lib/round-view';
import { signLines } from '@/features/stage/lib/sign';
import { drawTexture, useDisposal } from '@/features/stage/lib/texture';
import { PAINT } from '@/lib/paint';

const SIZE = { width: 1024, height: 340 };
const LETTER_WIDTH = 230;
const TEXT_WIDTH = SIZE.width - LETTER_WIDTH;

const drawBoard = (letter: string, text: string, colour: string) =>
  drawTexture(SIZE, context => {
    const lines = signLines(text);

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
    context.font = "900 210px 'Rubik Variable', sans-serif";

    context.fillText(letter, LETTER_WIDTH / 2 + 5, SIZE.height / 2 + 14);

    context.font = "800 126px 'Rubik Variable', sans-serif";

    for (const [index, line] of lines.entries()) {
      const y = SIZE.height / 2 + (index - (lines.length - 1) / 2) * 134;

      context.fillText(line, LETTER_WIDTH + TEXT_WIDTH / 2, y + 8, TEXT_WIDTH - 60);
    }
  });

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
  const texture = useMemo(() => drawBoard(letterOf(choice), text, colour), [choice, text, colour]);

  useDisposal(texture);

  return (
    <sprite scale={[6.3, (6.3 * SIZE.height) / SIZE.width, 1]}>
      <spriteMaterial map={texture} depthTest={false} toneMapped={false} />
    </sprite>
  );
}
