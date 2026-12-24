import { useMemo } from 'react';

import { drawTexture, useDisposal } from '@/features/stage/lib/texture';

const SIZE = { width: 768, height: 168 };

const drawLabel = (text: string) =>
  drawTexture(SIZE, context => {
    context.font = "800 96px 'Rubik Variable', sans-serif";
    context.lineWidth = 21;
    context.lineJoin = 'round';
    context.strokeStyle = '#ffffff';
    context.fillStyle = '#1c1a2e';

    context.strokeText(text, SIZE.width / 2, SIZE.height / 2, SIZE.width - 30);

    context.fillText(text, SIZE.width / 2, SIZE.height / 2, SIZE.width - 30);
  });

/** A text that floats in the scene and always faces the camera. */
export function Label({ text, width, height }: { text: string; width: number; height: number }) {
  const texture = useMemo(() => drawLabel(text), [text]);

  useDisposal(texture);

  return (
    <sprite position-y={height} scale={[width, (width * SIZE.height) / SIZE.width, 1]}>
      <spriteMaterial map={texture} depthTest={false} />
    </sprite>
  );
}
