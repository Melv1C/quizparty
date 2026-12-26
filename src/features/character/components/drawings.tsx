import { COLOURS, FACES, PLATE } from '@/features/character/lib/drawing';
import type { ShownLook } from '@/features/character/lib/gesture-look';
import { HATS, keyOf, type HatPart } from '@/features/character/lib/hats';
import type { Look } from '@/features/character/lib/look';
import { INK } from '@/lib/paint';
import { cn } from '@/lib/utils';

const OUTLINE = { stroke: INK, strokeWidth: 0.05, strokeLinejoin: 'round' } as const;

export function FaceDrawing({ face }: { face: Look['face'] }) {
  const { fill, line } = FACES[face];

  return (
    <svg aria-hidden viewBox="-3 0 106 100" className="size-9">
      <path d={PLATE.path} fill="none" stroke={INK} strokeWidth={8} />
      <FacePaths fill={fill} line={line} />
    </svg>
  );
}

function FacePaths({ fill, line }: { fill: string; line: string }) {
  return (
    <>
      <path d={PLATE.path} fill={PLATE.paint} />
      <path d={fill} fill={INK} />
      <path d={line} fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
    </>
  );
}

function HatShape({ part }: { part: HatPart }) {
  const { paint, x = 0, y } = part;

  if (part.shape === 'ball') {
    return <circle cx={x} cy={-y} r={part.radius} fill={paint} {...OUTLINE} />;
  }

  const { height, bottom, top, tilt = 0 } = part;

  return (
    <path
      d={`M${-bottom} 0L${-top} ${-height}H${top}L${bottom} 0Z`}
      fill={paint}
      {...OUTLINE}
      transform={`translate(${x} ${-y}) rotate(${(-tilt * 180) / Math.PI})`}
    />
  );
}

function HatShapes({ hat }: { hat: Look['hat'] }) {
  return HATS[hat].parts.map(part => <HatShape key={keyOf(part)} part={part} />);
}

export function HatDrawing({ hat }: { hat: Look['hat'] }) {
  return (
    <svg aria-hidden viewBox="-1.5 -2.15 3 1.8" className="size-full py-1">
      <HatShapes hat={hat} />
    </svg>
  );
}

function Head({ look: { colour, hat, face } }: { look: ShownLook }) {
  const { fill, line } = FACES[face];

  return (
    <>
      <circle r={1} fill={COLOURS[colour].paint} {...OUTLINE} />
      <g transform="translate(-0.78 -0.65) scale(0.0156)">
        <FacePaths fill={fill} line={line} />
      </g>
      <HatShapes hat={hat} />
    </>
  );
}

/** What tells a player apart next to their name. `className` gives its size. */
export function HeadDrawing({ look, className }: { look: Look; className: string }) {
  return (
    <svg aria-hidden viewBox="-1.5 -1.95 3 3" className={cn('shrink-0', className)}>
      <Head look={look} />
    </svg>
  );
}

/** A whole character. `className` gives its height. */
export function CharacterDrawing({ look, className }: { look: ShownLook; className: string }) {
  const { paint } = COLOURS[look.colour];

  return (
    <svg aria-hidden viewBox="-1.6 -2.2 3.2 4.9" className={className}>
      <circle cx={-1.12} cy={1.35} r={0.34} fill={paint} {...OUTLINE} />
      <circle cx={1.12} cy={1.35} r={0.34} fill={paint} {...OUTLINE} />
      <rect x={-0.82} y={0.4} width={1.64} height={2.2} rx={0.8} fill={paint} {...OUTLINE} />
      <Head look={look} />
    </svg>
  );
}
