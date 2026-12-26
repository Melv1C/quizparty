import { COLOURS, FACES, PLATE } from '@/features/character/lib/drawing';
import type { ShownLook } from '@/features/character/lib/gesture-look';
import { HATS, keyOf, type HatPart } from '@/features/character/lib/hats';
import type { Look } from '@/features/character/lib/look';
import { INK } from '@/lib/paint';

const OUTLINE = { stroke: INK, strokeWidth: 0.05, strokeLinejoin: 'round' } as const;

export function FaceDrawing({ face }: { face: Look['face'] }) {
  const { fill, line } = FACES[face];

  return (
    <svg aria-hidden viewBox="0 0 100 100" className="size-10">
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
    <svg aria-hidden viewBox="-1.5 -2.15 3 1.8" className="size-full p-1">
      <HatShapes hat={hat} />
    </svg>
  );
}

export function CharacterDrawing({
  look: { colour, hat, face },
  size = 'large',
}: {
  look: ShownLook;
  size?: 'small' | 'large';
}) {
  const { paint } = COLOURS[colour];
  const { fill, line } = FACES[face];

  return (
    <svg aria-hidden viewBox="-1.6 -2.2 3.2 4.9" className={size === 'small' ? 'h-28' : 'h-36'}>
      <circle cx={-1.12} cy={1.35} r={0.34} fill={paint} {...OUTLINE} />
      <circle cx={1.12} cy={1.35} r={0.34} fill={paint} {...OUTLINE} />
      <rect x={-0.82} y={0.4} width={1.64} height={2.2} rx={0.8} fill={paint} {...OUTLINE} />
      <circle r={1} fill={paint} {...OUTLINE} />
      <g transform="translate(-0.78 -0.65) scale(0.0156)">
        <FacePaths fill={fill} line={line} />
      </g>
      <HatShapes hat={hat} />
    </svg>
  );
}
