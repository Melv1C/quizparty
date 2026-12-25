import { formatNumber } from '@/features/game/lib/number';

import { PLATFORM } from './layout';

/** The blocks of the ruler: the scale in the middle, and one at each end for extreme numbers. */
export const RULER = { z: PLATFORM.z, depth: 6, scaleWidth: 20, endWidth: 5, endX: 13.5 };

const HALF_SCALE = RULER.scaleWidth / 2;
const HALF_SPAN = HALF_SCALE - 1.2;
const LONELY_RANGE = 4;
const EXTREME = 20;

const MARKS = 8;
const MINOR_MARKS = 5;

const NAME_WIDTH = 2.2;
const FRONT_ROW = RULER.z + 2;
const ROWS_DEPTH = 4.4;
const ROW_GAP = 1.4;

const lowerMedianOf = (sorted: number[]) => sorted[Math.ceil(sorted.length / 2) - 1] ?? 0;

const roundStep = (raw: number) => {
  const power = 10 ** Math.floor(Math.log10(raw));

  return power * ([1, 2, 5].find(step => step * power >= raw) ?? 10);
};

const marksOf = (centre: number, scale: number) => {
  const reach = HALF_SCALE / scale;
  const step = roundStep((2 * reach) / MARKS) / MINOR_MARKS;
  const first = Math.ceil((centre - reach) / step);
  const last = Math.floor((centre + reach) / step);

  return Array.from({ length: last - first + 1 }, (_, i) => {
    const value = (first + i) * step;

    return {
      x: (value - centre) * scale,
      label: (first + i) % MINOR_MARKS === 0 ? formatNumber(value) : null,
    };
  });
};

const spreadOnEnd = (numbers: number[], number: number, x: number) =>
  x + ((numbers.indexOf(number) + 0.5) / numbers.length - 0.5) * RULER.endWidth;

/**
 * A ruler whose scale fits these numbers. The few that are much further from the middle than the
 * others stand on its ends, in order, out of scale.
 */
export function layRuler(numbers: number[]) {
  const sorted = [...new Set(numbers)].toSorted((a, b) => a - b);
  const upperMedian = sorted[Math.floor(sorted.length / 2)] ?? 0;
  const middle = (lowerMedianOf(sorted) + upperMedian) / 2;
  const distances = sorted.map(number => Math.abs(number - middle)).toSorted((a, b) => a - b);
  const reach = lowerMedianOf(distances) * EXTREME;

  const low = sorted.filter(number => number < middle - reach);
  const high = sorted.filter(number => number > middle + reach);
  const near = sorted.slice(low.length, sorted.length - high.length);

  const smallest = near[0] ?? 0;
  const largest = near.at(-1) ?? 0;
  const centre = (smallest + largest) / 2;
  const scale = HALF_SPAN / ((largest - smallest) / 2 || LONELY_RANGE);

  const xOf = (number: number) => {
    if (low.includes(number)) {
      return spreadOnEnd(low, number, -RULER.endX);
    }

    return high.includes(number)
      ? spreadOnEnd(high, number, RULER.endX)
      : (number - centre) * scale;
  };

  return { xOf, marks: numbers.length > 0 ? marksOf(centre, scale) : [] };
}

/** Where each player stands: at their number, behind those whose name they would hide. */
export function standOn({ xOf }: ReturnType<typeof layRuler>, answers: (number | null)[]) {
  const placed: { x: number; row: number }[] = [];

  const spots = answers.map(answer => {
    if (answer === null) {
      return null;
    }

    const x = xOf(answer);

    const taken = new Set(
      placed.filter(other => Math.abs(other.x - x) < NAME_WIDTH).map(({ row }) => row),
    );

    const row = answers.findIndex((_, index) => !taken.has(index));

    placed.push({ x, row });

    return { x, row };
  });

  const lastRow = Math.max(1, ...placed.map(({ row }) => row));
  const gap = Math.min(ROW_GAP, ROWS_DEPTH / lastRow);

  return spots.map(spot =>
    spot === null ? null : ([spot.x, FRONT_ROW - spot.row * gap] satisfies [number, number]),
  );
}
