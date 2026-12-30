import { describe, expect, it } from 'vite-plus/test';

import { rankingLines } from '@/features/game/lib/ranking-lines';

const PLAYERS = [
  { name: 'Léa', points: 1010, gain: 30, place: 2, placeBefore: 1 },
  { name: 'Tom', points: 300, gain: 0, place: 3, placeBefore: 3 },
  { name: 'Zoé', points: 1050, gain: 150, place: 1, placeBefore: 2 },
];

const linesAt = (elapsed: number) =>
  rankingLines(PLAYERS, elapsed).map(({ player, place, points, shift }) => [
    player.name,
    place,
    points,
    shift,
  ]);

describe(rankingLines, () => {
  it('begins with the totals, the places and the order from before the question', () => {
    expect(linesAt(900)).toStrictEqual([
      ['Zoé', 2, 900, 1],
      ['Léa', 1, 980, -1],
      ['Tom', 3, 300, 0],
    ]);
  });

  it('counts the totals up before the lines move', () => {
    expect(linesAt(1450)).toStrictEqual([
      ['Zoé', 2, 975, 1],
      ['Léa', 1, 995, -1],
      ['Tom', 3, 300, 0],
    ]);
  });

  it('ends with the new totals, places and order', () => {
    const final = [
      ['Zoé', 1, 1050, 0],
      ['Léa', 2, 1010, 0],
      ['Tom', 3, 300, 0],
    ];

    expect(linesAt(2000)).toStrictEqual(final);
    expect(linesAt(Infinity)).toStrictEqual(final);
  });
});
