import { describe, expect, it } from 'vite-plus/test';

import { PIECES_TOLD_AT } from '@/features/game/lib/steps/falls';
import { playerWith } from '@/features/game/lib/test-round';

import { playOnRuler } from './play-on-ruler';

describe('the ruler', () => {
  it.each([
    { right: 100, winners: [100, 90], losers: [60, 10, 200] },
    { right: 0, winners: [0], losers: [50, 100] },
    { right: 900, winners: [50, 60], losers: [40] },
    { right: 6, winners: [3, 4, 5, 6, 7, 8, 9], losers: [1, 2, 10, 11, 12] },
    { right: 30, winners: [30, 31], losers: [] },
    { right: 7, winners: [], losers: [5] },
  ])(
    'stays under $right and $winners, and breaks under $losers before the answer is told',
    ({ right, winners, losers }) => {
      const players = [
        ...winners.map(answer => playerWith(answer, 100)),
        ...losers.map(answer => playerWith(answer)),
      ];

      const { ruler, safe, pieces, partOf } = playOnRuler(players, right);
      const parts = players.map((_, index) => partOf(index));

      const xs = [ruler.xOf(right), ...parts.map(({ target }) => Number(target?.[0]))];

      const standing = xs.map(
        x => safe.filter(({ from, to }) => Math.sign(x - from) > Math.sign(x - to)).length,
      );

      expect(standing).toStrictEqual([1, ...winners.map(() => 1), ...losers.map(() => 0)]);

      expect(parts.map(({ outcome }) => outcome)).toStrictEqual([
        ...winners.map(() => 'wins'),
        ...losers.map(() => 'falls'),
      ]);

      expect(Math.max(...pieces.map(({ fallsAt }) => fallsAt))).toBeLessThan(PIECES_TOLD_AT);
    },
  );
});
