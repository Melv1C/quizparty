import { useEffect, useMemo } from 'react';
import { CanvasTexture, SRGBColorSpace } from 'three';

import { INK } from '@/lib/paint';

const FONT = "'Rubik Variable'";

export interface Size {
  width: number;
  height: number;
}

export const fontOf = (weight: number, size: number) => `${weight} ${size}px ${FONT}, sans-serif`;

export const loadFont = async () => {
  try {
    await document.fonts.load(`800 1em ${FONT}`);
  } catch (error) {
    console.warn(`Font ${FONT} did not load: ${String(error)}`);
  }
};

export const writeLines = (
  context: CanvasRenderingContext2D,
  lines: string[],
  { x, y, lineHeight, maxWidth }: { x: number; y: number; lineHeight: number; maxWidth: number },
) => {
  for (const [index, line] of lines.entries()) {
    context.fillText(line, x, y + (index - (lines.length - 1) / 2) * lineHeight, maxWidth);
  }
};

/** A board with round corners, which fills the drawing up to its thick edge. `strip` paints the inside before the edge. */
export const drawBoard = (
  context: CanvasRenderingContext2D,
  { width, height }: Size,
  {
    inset,
    radius,
    line,
    board = '#ffffff',
    edge = INK,
    strip,
  }: {
    inset: number;
    radius: number;
    line: number;
    board?: string;
    edge?: string;
    strip?: { colour: string; size: Size } | undefined;
  },
) => {
  context.beginPath();

  context.roundRect(inset, inset, width - 2 * inset, height - 2 * inset, radius);

  context.fillStyle = board;

  context.fill();

  if (strip !== undefined) {
    context.save();

    context.clip();

    context.fillStyle = strip.colour;

    context.fillRect(0, 0, strip.size.width, strip.size.height);

    context.restore();
  }

  context.lineWidth = line;
  context.strokeStyle = edge;

  context.stroke();
};

const drawTexture = (size: Size, draw: (context: CanvasRenderingContext2D) => void) => {
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');

  Object.assign(canvas, size);

  if (context !== null) {
    context.textAlign = 'center';
    context.textBaseline = 'middle';

    draw(context);
  }

  const texture = new CanvasTexture(canvas);

  texture.colorSpace = SRGBColorSpace;

  return texture;
};

/** A texture drawn on a canvas, with texts centred by default. It is drawn again when `draw` changes. */
export const useDrawnTexture = (size: Size, draw: (context: CanvasRenderingContext2D) => void) => {
  const texture = useMemo(() => drawTexture(size, draw), [size, draw]);

  useEffect(
    () => () => {
      texture.dispose();
    },
    [texture],
  );

  return texture;
};
