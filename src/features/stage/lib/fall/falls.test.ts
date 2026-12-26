import { describe, expect, it } from 'vite-plus/test';

import { toldAt } from '@/features/game/lib/fall/times';
import { choiceRound, playerWith } from '@/features/game/lib/test-round';
import type { Part } from '@/features/stage/lib/motion';

import { blockOrder, platformOrder } from './order';
import { playOnRuler } from './play-on-ruler';

describe('the wrong platforms', () => {
  it.each([
    { choices: ['Vrai', 'Faux'], rightAnswer: 0, wrong: [1] },
    { choices: ['A', 'B', 'C', 'D'], rightAnswer: 2, wrong: [0, 1, 3] },
  ])(
    'all fall one by one before the answer is told: $choices',
    ({ choices, rightAnswer, wrong }) => {
      const round = choiceRound(choices, rightAnswer);
      const falls = platformOrder(round);
      const times = [...falls.values()];

      expect(new Set(falls.keys())).toStrictEqual(new Set(wrong));
      expect(new Set(times).size).toBe(wrong.length);
      expect(Math.max(...times)).toBeLessThan(toldAt(round));
    },
  );

  it('fall in an order that changes with the question', () => {
    const round = choiceRound(['A', 'B', 'C', 'D'], 0);

    const orders = Array.from({ length: 20 }, (_, i) =>
      [...platformOrder({ ...round, text: `Question ${i}` }).keys()].join(','),
    );

    expect(new Set(orders).size).toBeGreaterThan(3);
  });
});

describe('the blocks of a free-text question', () => {
  it('fall under those without points only', () => {
    const players = [0, 100, 0].map(gain => playerWith('non', gain));

    expect(new Set(blockOrder(players, 'Question').keys())).toStrictEqual(new Set([0, 2]));
  });
});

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
      const parts: Partial<Part>[] = players.map((_, index) => partOf(index));

      const xs = [ruler.xOf(right), ...parts.map(({ target }) => Number(target?.[0]))];

      const standing = xs.map(
        x => safe.filter(({ from, to }) => Math.sign(x - from) > Math.sign(x - to)).length,
      );

      expect(standing).toStrictEqual([1, ...winners.map(() => 1), ...losers.map(() => 0)]);

      expect(parts.map(({ outcome }) => outcome)).toStrictEqual([
        ...winners.map(() => 'wins'),
        ...losers.map(() => 'falls'),
      ]);

      expect(Math.max(...pieces.map(({ fallsAt }) => fallsAt))).toBeLessThan(
        toldAt({ type: 'number' }),
      );
    },
  );
});
