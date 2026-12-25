import { useCallback } from 'react';

import { fontOf } from '@/features/stage/lib/texture';
import { INK } from '@/lib/paint';

import { Billboard } from './billboard';

const SIZE = { width: 768, height: 168 };

const drawLabel = (context: CanvasRenderingContext2D, text: string) => {
  context.font = fontOf(800, 96);
  context.lineWidth = 21;
  context.lineJoin = 'round';
  context.strokeStyle = '#ffffff';
  context.fillStyle = INK;

  context.strokeText(text, SIZE.width / 2, SIZE.height / 2, SIZE.width - 30);

  context.fillText(text, SIZE.width / 2, SIZE.height / 2, SIZE.width - 30);
};

export function Label({ text, width, height }: { text: string; width: number; height: number }) {
  const draw = useCallback(
    (context: CanvasRenderingContext2D) => {
      drawLabel(context, text);
    },
    [text],
  );

  return (
    <group position-y={height}>
      <Billboard size={SIZE} width={width} draw={draw} />
    </group>
  );
}
