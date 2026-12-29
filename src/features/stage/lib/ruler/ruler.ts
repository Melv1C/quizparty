import { formatNumber } from '@/features/game/lib/number';
import { keepApart } from '@/features/stage/lib/keep-apart';
import { NAME_WIDTH } from '@/features/stage/lib/layout';
import { PLATFORM } from '@/features/stage/lib/platforms';

/** The blocks of the ruler: the scale in the middle, and one at each end for extreme numbers. */
export const RULER = {
  z: PLATFORM.z,
  depth: PLATFORM.size[1],
  scaleWidth: 20,
  endWidth: 5,
  endX: 13.5,
};

/** The arrow that lands on the right answer, behind the ruler. */
export const ARROW = { z: PLATFORM.z - 2.7, top: 7.6, width: 6.4 };

const HALF_SCALE = RULER.scaleWidth / 2;
const HALF_SPAN = HALF_SCALE - 1.2;
const LONELY_RANGE = 4;
const EXTREME = 20;

const MARKS = 8;
const MINOR_MARKS = 5;

const ROWS = [2.5, 0, -2.5].map(offset => RULER.z + offset);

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

/**
 * Where each player stands: at their number, behind those whose name they would hide. When every
 * row is taken there, they stand as close to it as the names allow.
 */
export function standOn({ xOf }: ReturnType<typeof layRuler>, answers: (number | null)[]) {
  const rows = ROWS.map(depth => ({
    depth,
    edge: -Infinity,
    players: new Array<{ index: number; x: number }>(),
  }));

  const placed = answers
    .flatMap((answer, index) => (answer === null ? [] : [{ index, x: xOf(answer) }]))
    .toSorted((a, b) => a.x - b.x);

  for (const player of placed) {
    const nearest = Math.min(...rows.map(({ edge }) => edge));
    const row = rows.find(({ edge }) => edge <= Math.max(nearest, player.x - NAME_WIDTH));

    if (row !== undefined) {
      row.players.push(player);

      row.edge = Math.max(player.x, row.edge + NAME_WIDTH);
    }
  }

  const spots = new Map<number, [x: number, z: number]>();

  for (const { depth, players } of rows) {
    const places = keepApart(
      players.map(({ x }) => x),
      NAME_WIDTH,
    );

    for (const [rank, { index, x }] of players.entries()) {
      spots.set(index, [places[rank] ?? x, depth]);
    }
  }

  return answers.map((_, index) => spots.get(index) ?? null);
}
