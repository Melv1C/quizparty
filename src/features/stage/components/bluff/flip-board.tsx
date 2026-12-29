import { useFrame } from '@react-three/fiber';
import { useCallback, useRef } from 'react';
import { MathUtils, type Group } from 'three';

import { letterOf } from '@/features/game/lib/wording';
import { Billboard } from '@/features/stage/components/billboard';
import { fitLines } from '@/features/stage/lib/bluff/fit-lines';
import type { Part } from '@/features/stage/lib/motion';
import { fontOf, writeLines } from '@/features/stage/lib/texture';
import { useStepClock } from '@/features/stage/lib/use-step-clock';
import { PAINT } from '@/lib/paint';

const SIZE = { width: 640, height: 300 };
const MIDDLE = SIZE.width / 2;
const TEXT_WIDTH = 560;
const STRIP = 84;
const FLIP_SECONDS = 0.32;

const GREY = { board: '#5a5772', edge: '#a9a6bd' };

const drawFrame = (
  context: CanvasRenderingContext2D,
  { board, edge, strip }: { board: string; edge: string; strip?: string },
) => {
  context.beginPath();

  context.roundRect(8, 8, SIZE.width - 16, SIZE.height - 16, 46);

  context.fillStyle = board;

  context.fill();

  if (strip !== undefined) {
    context.save();

    context.clip();

    context.fillStyle = strip;

    context.fillRect(0, 0, SIZE.width, STRIP);

    context.restore();
  }

  context.lineWidth = 16;
  context.strokeStyle = edge;

  context.stroke();
};

const drawProposal = (
  context: CanvasRenderingContext2D,
  { letter, text, colour }: { letter: string; text: string; colour: string },
) => {
  drawFrame(context, { board: '#ffffff', edge: PAINT.ink, strip: colour });

  context.fillStyle = PAINT.ink;
  context.font = fontOf(900, 72);

  context.fillText(letter, MIDDLE, 54);

  context.font = fontOf(800, 100);

  const { lines, size } = fitLines(text, {
    width: TEXT_WIDTH,
    height: 186,
    largest: 120,
    widthOf: line => context.measureText(line).width,
    measuredAt: 100,
  });

  context.font = fontOf(800, size);

  writeLines(context, lines, { x: MIDDLE, y: 189, lineHeight: size, maxWidth: TEXT_WIDTH });
};

const drawAuthor = (
  context: CanvasRenderingContext2D,
  { author, paint, trapped }: { author: string; paint: string; trapped: number },
) => {
  const isBelieved = trapped > 0;

  drawFrame(context, isBelieved ? { board: PAINT.ink, edge: paint } : GREY);

  context.fillStyle = '#ffffff';
  context.font = fontOf(900, 116);

  context.fillText(author, MIDDLE, isBelieved ? 112 : 156, TEXT_WIDTH);

  if (isBelieved) {
    context.fillStyle = PAINT.sun;
    context.font = fontOf(800, 74);

    context.fillText(`${trapped} ${trapped === 1 ? 'piégé' : 'piégés'}`, MIDDLE, 222, TEXT_WIDTH);
  }
};

/** The board of a proposal. When its block falls, it stays in the air and turns around to show who wrote it: in grey when nobody believed it. */
export function FlipBoard({
  step,
  proposal,
  text,
  colour,
  width,
  fallsAt,
  author,
  paint,
  trapped,
}: {
  step: Part['step'];
  proposal: number;
  text: string;
  colour: string;
  width: number;
  /** In seconds after the first tremor: null for the truth */
  fallsAt: number | null;
  author: string;
  /** The colour of the character of its author */
  paint: string;
  /** How many players voted for it */
  trapped: number;
}) {
  const frontRef = useRef<Group>(null);
  const backRef = useRef<Group>(null);
  const secondsAt = useStepClock(step);

  const drawFront = useCallback(
    (context: CanvasRenderingContext2D) => {
      drawProposal(context, { letter: letterOf(proposal), text, colour });
    },
    [proposal, text, colour],
  );

  const drawBack = useCallback(
    (context: CanvasRenderingContext2D) => {
      drawAuthor(context, { author, paint, trapped });
    },
    [author, paint, trapped],
  );

  useFrame(({ clock }) => {
    const late = step === 'reveal' && fallsAt !== null ? secondsAt(clock.elapsedTime) - fallsAt : 0;

    const turn = MathUtils.clamp(late / FLIP_SECONDS, 0, 1) * Math.PI;
    const pop = 1 + Math.sin(turn) * 0.25;

    for (const [side, group] of [
      [Math.cos(turn), frontRef.current],
      [-Math.cos(turn), backRef.current],
    ] as const) {
      if (group !== null) {
        group.visible = side > 0;

        group.scale.set(Math.max(0.001, side), pop, 1);
      }
    }
  });

  return (
    <>
      <group ref={frontRef}>
        <Billboard size={SIZE} width={width} draw={drawFront} />
      </group>
      <group ref={backRef} visible={false}>
        <Billboard size={SIZE} width={width} draw={drawBack} />
      </group>
    </>
  );
}
