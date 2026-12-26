import { pieceFalls } from '@/features/game/lib/fall/times';
import { RULER } from '@/features/stage/lib/ruler';

/** A part of the ruler, between two x. */
export interface Cut {
  from: number;
  to: number;
}

/** A part that swings down on `side` of what stays, then lets go. */
export interface Piece extends Cut {
  side: -1 | 1;
  /** In seconds after the first tremor */
  fallsAt: number;
}

/** The blocks of the ruler, before it breaks. */
export const BLOCKS = [
  { x: -RULER.endX, width: RULER.endWidth },
  { x: 0, width: RULER.scaleWidth },
  { x: RULER.endX, width: RULER.endWidth },
].map(({ x, width }) => ({ from: x - width / 2, to: x + width / 2 }) satisfies Cut);

const WIDEST = 3.4;
const SMALLEST = 0.9;

const cutIn = ({ from, to }: Cut) => {
  const count = Math.ceil((to - from) / WIDEST);
  const width = (to - from) / count;

  return Array.from({ length: count }, (_, i) => ({
    from: from + i * width,
    to: from + (i + 1) * width,
  }));
};

const within = (x: number, { from, to }: Cut) => {
  const inside = Math.max(from, Math.min(to, x));

  if (inside - from < SMALLEST) {
    return from;
  }

  return to - inside < SMALLEST ? to : inside;
};

const alternate = (left: Cut[], right: Cut[]) => {
  const all = [
    ...left.map((cut, rank) => ({ cut, side: -1 as const, rank })),
    ...right.map((cut, rank) => ({ cut, side: 1 as const, rank })),
  ];

  const isLongerOnLeft = left.length > right.length;

  return all.toSorted(
    (a, b) => a.rank - b.rank || (isLongerOnLeft ? a.side - b.side : b.side - a.side),
  );
};

/**
 * What stays of the ruler between `low` and `high`, and the pieces that fall on both sides: from
 * the ends to the middle, one side after the other, so that the first ones say little.
 */
export function breakRuler(low: number, high: number) {
  const parts = BLOCKS.map(block => ({
    block,
    from: low > block.to ? block.to : within(low, block),
    to: high < block.from ? block.from : within(high, block),
  }));

  const left = parts.flatMap(({ block, from }) => cutIn({ from: block.from, to: from }));

  const right = parts.flatMap(({ block, to }) => cutIn({ from: to, to: block.to })).toReversed();

  const falling = alternate(left, right);
  const times = pieceFalls(falling.length);

  const pieces = falling.map(
    ({ cut: { from, to }, side }, rank) =>
      ({ from, to, side, fallsAt: times[rank] ?? 0 }) satisfies Piece,
  );

  return {
    safe: parts.filter(({ from, to }) => to > from).map(({ from, to }) => ({ from, to })),
    pieces,
  };
}
