import { useEffect, useMemo } from 'react';
import { CanvasTexture, SRGBColorSpace } from 'three';

const SIZE = { width: 768, height: 168 };

const drawLabel = (text: string) => {
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');

  Object.assign(canvas, SIZE);

  if (context !== null) {
    context.font = "800 96px 'Rubik Variable', sans-serif";
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.lineWidth = 21;
    context.lineJoin = 'round';
    context.strokeStyle = '#ffffff';
    context.fillStyle = '#1c1a2e';

    context.strokeText(text, SIZE.width / 2, SIZE.height / 2, SIZE.width - 30);

    context.fillText(text, SIZE.width / 2, SIZE.height / 2, SIZE.width - 30);
  }

  const texture = new CanvasTexture(canvas);

  texture.colorSpace = SRGBColorSpace;

  return texture;
};

/** A text that floats in the scene and always faces the camera. */
export function Label({ text, width, height }: { text: string; width: number; height: number }) {
  const texture = useMemo(() => drawLabel(text), [text]);

  useEffect(
    () => () => {
      texture.dispose();
    },
    [texture],
  );

  return (
    <sprite position-y={height} scale={[width, (width * SIZE.height) / SIZE.width, 1]}>
      <spriteMaterial map={texture} depthTest={false} />
    </sprite>
  );
}
