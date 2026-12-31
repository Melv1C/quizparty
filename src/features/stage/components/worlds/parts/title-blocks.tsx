import { useCallback } from 'react';
import { Euler, MathUtils, Matrix4, PlaneGeometry } from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

import { Still } from '@/features/stage/components/still';
import { roundedBox } from '@/features/stage/lib/geometry';
import { PIT } from '@/features/stage/lib/platforms';
import { fontOf, useDrawnTexture } from '@/features/stage/lib/texture';
import { PAINT } from '@/lib/paint';
import { SITE_NAME } from '@/lib/site';

const TITLE = SITE_NAME.toUpperCase().split('');

const BLOCKS = TITLE.flatMap((letter, index) => {
  const turn = Math.sin(index * 2.4) * 0.16;

  return letter === ' '
    ? []
    : [
        {
          letter,
          index,
          position: [
            (index - (TITLE.length - 1) / 2) * 2.85,
            -1.6 + (index % 2) * 0.35,
            PIT.back + 2.4,
          ] satisfies [number, number, number],
          rotation: [-0.12, turn, turn * 0.6] satisfies [number, number, number],
        },
      ];
});

const BLEED = 6 / 128;

const TILE = { width: 128 * BLOCKS.length, height: 128 };

const FACES = mergeGeometries(
  BLOCKS.map(({ position, rotation }, rank) => {
    const face = new PlaneGeometry(2.15, 2.15)
      .translate(0, 0, 1.31)
      .applyMatrix4(
        new Matrix4().makeRotationFromEuler(new Euler(...rotation)).setPosition(...position),
      );

    const { uv } = face.attributes;

    for (let corner = 0; corner < (uv?.count ?? 0); corner += 1) {
      uv?.setXY(
        corner,
        (rank + MathUtils.lerp(BLEED, 1 - BLEED, uv.getX(corner))) / BLOCKS.length,
        MathUtils.lerp(BLEED, 1 - BLEED, uv.getY(corner)),
      );
    }

    return face;
  }),
);

const drawLetter = (context: CanvasRenderingContext2D, letter: string, colour: string) => {
  context.fillStyle = colour;

  context.fillRect(0, 0, 128, 128);

  context.fillStyle = PAINT.cream;

  context.beginPath();

  context.roundRect(14, 14, 100, 100, 14);

  context.fill();

  context.font = fontOf(900, 92);
  context.fillStyle = PAINT.ink;

  context.fillText(letter, 64, 71);
};

export function TitleBlocks({ colours }: { colours: string[] }) {
  const draw = useCallback(
    (context: CanvasRenderingContext2D) => {
      for (const { letter, index } of BLOCKS) {
        drawLetter(context, letter, colours[index % colours.length] ?? PAINT.sun);

        context.translate(128, 0);
      }
    },
    [colours],
  );

  const texture = useDrawnTexture(TILE, draw);

  return (
    <>
      <Still>
        {BLOCKS.map(({ index, position, rotation }) => (
          <mesh
            key={index}
            position={position}
            rotation={rotation}
            geometry={roundedBox([2.6, 2.6, 2.6])}
          >
            <meshLambertMaterial color={colours[index % colours.length] ?? PAINT.sun} />
          </mesh>
        ))}
      </Still>
      <mesh geometry={FACES}>
        <meshLambertMaterial
          map={texture}
          polygonOffset
          polygonOffsetFactor={-1}
          polygonOffsetUnits={-4}
        />
      </mesh>
    </>
  );
}
