import { useCallback } from 'react';

import { roundedBox } from '@/features/stage/lib/geometry';
import { PIT } from '@/features/stage/lib/layout';
import { fontOf, useDrawnTexture } from '@/features/stage/lib/texture';
import { PAINT } from '@/lib/paint';
import { SITE_NAME } from '@/lib/site';

const TITLE = SITE_NAME.toUpperCase().split('');
const TILE = { width: 128, height: 128 };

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

/** The name of the game, in blocks along the back wall. */
export function TitleBlocks({ colours }: { colours: string[] }) {
  return TITLE.map((letter, index) =>
    letter === ' ' ? null : (
      <LetterBlock
        // oxlint-disable-next-line react/no-array-index-key -- the title never changes
        key={index}
        letter={letter}
        colour={colours[index % colours.length] ?? PAINT.sun}
        position={[
          (index - (TITLE.length - 1) / 2) * 2.85,
          -1.6 + (index % 2) * 0.35,
          PIT.back + 2.4,
        ]}
        turn={Math.sin(index * 2.4) * 0.16}
      />
    ),
  );
}

function LetterBlock({
  letter,
  colour,
  position,
  turn,
}: {
  letter: string;
  colour: string;
  position: [number, number, number];
  turn: number;
}) {
  const draw = useCallback(
    (context: CanvasRenderingContext2D) => {
      drawLetter(context, letter, colour);
    },
    [letter, colour],
  );

  const texture = useDrawnTexture(TILE, draw);

  return (
    <group position={position} rotation={[-0.12, turn, turn * 0.6]}>
      <mesh geometry={roundedBox([2.6, 2.6, 2.6])}>
        <meshLambertMaterial color={colour} />
      </mesh>
      <mesh position-z={1.31}>
        <planeGeometry args={[2.15, 2.15]} />
        <meshLambertMaterial map={texture} />
      </mesh>
    </group>
  );
}
