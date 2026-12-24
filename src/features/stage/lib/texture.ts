import { useEffect } from 'react';
import { CanvasTexture, SRGBColorSpace } from 'three';

/** A texture drawn on a canvas of this size, with texts centred by default. */
export const drawTexture = (
  size: { width: number; height: number },
  draw: (context: CanvasRenderingContext2D) => void,
) => {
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

/** Free the texture once it is replaced or gone. */
export const useDisposal = (texture: CanvasTexture) => {
  useEffect(
    () => () => {
      texture.dispose();
    },
    [texture],
  );
};
