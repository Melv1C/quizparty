import { toldAt } from '@/features/game/lib/fall/times';
import type { TvPlayer } from '@/features/game/lib/round-view';
import { spread } from '@/features/stage/lib/layout';
import type { Part } from '@/features/stage/lib/motion';
import { layRuler, NAME_WIDTH, standOn } from '@/features/stage/lib/ruler';

import { BLOCKS, breakRuler, type Piece } from './break-ruler';
import { START_FALLS_AT } from './order';

const MARGIN = 1.3;
const BEFORE_RULER = { gap: 2.2, z: 0 };
const TOLD_AT = toldAt({ type: 'number' });

/** How many players did not answer, among those before `end`. */
export const absentBefore = (players: TvPlayer[], end = players.length) =>
  players.slice(0, end).filter(({ answer }) => answer === null).length;

const mirrorOf = (given: number[], right: number) => {
  const [least, most] = [Math.min(...given), Math.max(...given)];

  return given.length > 0 && (right < least || right > most) ? [least + most - right] : [];
};

const nearestTo = (x: number, pieces: Piece[]) =>
  pieces.toSorted(
    (a, b) => Math.abs((a.from + a.to) / 2 - x) - Math.abs((b.from + b.to) / 2 - x),
  )[0];

interface Standing {
  index: number;
  spot: [x: number, z: number];
}

const fallOn = (
  side: Piece['side'],
  lost: Standing[],
  { edge, pieces }: { edge: number; pieces: Piece[] },
) => {
  const nextIn = new Map<number, number>();
  const falls = new Map<number, Partial<Part>>();
  const near = pieces.filter(piece => piece.side === side);

  for (const { index, spot } of lost.toSorted((a, b) => side * (a.spot[0] - b.spot[0]))) {
    const [wanted, z] = spot;
    const x = side * Math.max(side * wanted, side * (nextIn.get(z) ?? edge + side * 0.9));
    const piece = nearestTo(x, near);

    nextIn.set(z, x + side * NAME_WIDTH);

    falls.set(index, { target: [x, z], outcome: 'falls', actsAt: piece?.fallsAt ?? 0, piece });
  }

  return falls;
};

const breakAround = (
  rightX: number,
  {
    players,
    spots,
    right,
  }: { players: TvPlayer[]; spots: (Standing['spot'] | null)[]; right: number },
) => {
  const standing = spots.flatMap((spot, index) => (spot === null ? [] : [{ index, spot }]));
  const hasWon = ({ index }: Standing) => (players[index]?.gain ?? 0) > 0;
  const lost = standing.filter(player => !hasWon(player));
  const safeXs = [rightX, ...standing.filter(player => hasWon(player)).map(({ spot: [x] }) => x)];

  const { safe, pieces } = breakRuler(Math.min(...safeXs) - MARGIN, Math.max(...safeXs) + MARGIN);

  const ends = safe.flatMap(({ from, to }) => [from, to]);
  const isLow = ({ index }: Standing) => Number(players[index]?.answer) < right;

  const falls = new Map([
    ...fallOn(
      -1,
      lost.filter(player => isLow(player)),
      { edge: Math.min(...ends), pieces },
    ),
    ...fallOn(
      1,
      lost.filter(player => !isLow(player)),
      { edge: Math.max(...ends), pieces },
    ),
  ]);

  return { safe, pieces, falls };
};

/**
 * The ruler that fits the answers, and the part of each player on it, or in front of it without an
 * answer. Once the right answer is known, only what is between it and those who win points stays.
 * A right answer further than all the others makes as much room on both sides: room on its side only
 * would give it away.
 */
export const playOnRuler = (players: TvPlayer[], right: number | null) => {
  const answers = players.map(({ answer }) => (typeof answer === 'number' ? answer : null));
  const given = answers.filter(answer => answer !== null);
  const runRuler = layRuler(given);
  const ruler = right === null ? runRuler : layRuler([...given, right, ...mirrorOf(given, right)]);
  const [runEnds, spots] = [standOn(runRuler, answers), standOn(ruler, answers)];

  const { safe, pieces, falls } =
    right === null
      ? { safe: BLOCKS, pieces: [], falls: new Map<number, Partial<Part>>() }
      : breakAround(ruler.xOf(right), { players, spots, right });

  const partOf = (index: number) => {
    const [spot, runEnd] = [spots[index], runEnds[index]];

    if (spot && runEnd) {
      return {
        target: spot,
        runEnd,
        outcome: 'wins',
        actsAt: TOLD_AT,
        ...falls.get(index),
      } satisfies Partial<Part>;
    }

    const rank = absentBefore(players, index);

    return {
      actsAt: START_FALLS_AT,
      afloat: [spread(rank, absentBefore(players), BEFORE_RULER.gap), BEFORE_RULER.z],
    } satisfies Partial<Part>;
  };

  return { ruler, safe, pieces, partOf };
};
