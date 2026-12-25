import { useEffect, useMemo } from 'react';
import { CanvasTexture, SRGBColorSpace } from 'three';

const FONT = "'Rubik Variable'";

export interface Size {
  width: number;
  height: number;
}

/** The font of the texts in the scene, as a canvas wants it. */
export const fontOf = (weight: number, size: number) => `${weight} ${size}px ${FONT}, sans-serif`;

export const loadFont = async () => {
  await Promise.allSettled([document.fonts.load(`800 1em ${FONT}`)]);
};

/** Write lines around the middle of a texture, or around this place. */
export const writeLines = (
  context: CanvasRenderingContext2D,
  lines: string[],
  { x, y, lineHeight, maxWidth }: { x: number; y: number; lineHeight: number; maxWidth: number },
) => {
  for (const [index, line] of lines.entries()) {
    context.fillText(line, x, y + (index - (lines.length - 1) / 2) * lineHeight, maxWidth);
  }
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
