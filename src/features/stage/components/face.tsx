import { useCallback } from 'react';

import { FACES, PLATE } from '@/features/character/lib/drawing';
import type { Look } from '@/features/character/lib/look';
import { useDrawnTexture } from '@/features/stage/lib/texture';
import { INK } from '@/lib/paint';

const SIZE = { width: 256, height: 256 };
const WIDTH = 1.9;
const HEIGHT = 1.7;
const RADIUS = 1.02;

const drawFace = (context: CanvasRenderingContext2D, face: Look['face']) => {
  context.scale(SIZE.width / 100, SIZE.height / 100);

  context.fillStyle = PLATE.paint;

  const [plate, filled, line] = [PLATE.path, FACES[face].fill, FACES[face].line].map(
    path => new Path2D(path),
  );

  context.fill(plate);

  context.fillStyle = INK;

  context.fill(filled);

  context.strokeStyle = INK;
  context.lineWidth = 8;
  context.lineCap = 'round';

  context.stroke(line);
};

/** A face, on the front of a head with a radius of 1 around the origin. */
export function Face({ face, opacity }: { face: Look['face']; opacity: number }) {
  const draw = useCallback(
    (context: CanvasRenderingContext2D) => {
      drawFace(context, face);
    },
    [face],
  );

  const texture = useDrawnTexture(SIZE, draw);

  return (
    <mesh>
      <sphereGeometry
        args={[RADIUS, 12, 12, (Math.PI - WIDTH) / 2, WIDTH, (Math.PI - HEIGHT) / 2 + 0.1, HEIGHT]}
      />
      <meshLambertMaterial map={texture} transparent opacity={opacity} />
    </mesh>
  );
}
