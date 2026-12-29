import { describe, expect, it } from 'vite-plus/test';

import { toldAt } from '@/features/game/lib/fall/times';
import { bluffRound, choiceRound, playerWith } from '@/features/game/lib/test-round';
import type { Part } from '@/features/stage/lib/motion';

import { fallsIn } from './falls';
import { blockOrder, lieOrder, platformOrder, START_FALLS_AT } from './order';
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

const waitAfter = (isVoted: boolean, isBeforeLast: boolean, reading: number) =>
  (isVoted ? reading : 0.4) + (isBeforeLast ? 0.5 : 0);

describe('the lies of a bluff', () => {
  const PROPOSALS = Array.from({ length: 13 }, (_, index) => `Proposition ${index}`);
  const TRUTH = 4;

  const fallsAfter = (votes: number[], text = 'Question') => {
    const { falls, toldAt: told } = lieOrder(
      votes.map(vote => playerWith(vote)),
      { ...bluffRound(PROPOSALS, TRUTH), text },
    );

    const inTime = [...falls].toSorted(([, a], [, b]) => a - b);
    const times = inTime.map(([, time]) => time);

    return {
      order: inTime.map(([lie]) => lie),
      waits: times.slice(1).map((time, rank) => time - (times[rank] ?? 0)),
      told,
    };
  };

  it.each([
    { votes: [TRUTH, 0, 1, 2, 3, 0, 0], reading: 0.95, told: 8.5 },
    { votes: [0, 1, 2, 3, 5, 6, 7, 8, 9, 10, 11, 12], reading: 0.75, told: 10.5 },
  ])(
    'all fall one by one, and leave time to read who trapped someone: $votes',
    ({ votes, reading, told }) => {
      const fallen = fallsAfter(votes);

      const expected = fallen.order
        .slice(0, -1)
        .map((lie, rank) => waitAfter(votes.includes(lie), rank === 10, reading));

      expect(fallen.order.toSorted((a, b) => a - b)).toStrictEqual(
        PROPOSALS.map((_, index) => index).filter(index => index !== TRUTH),
      );

      expect(fallen.waits).toStrictEqual(expected.map(wait => expect.closeTo(wait)));

      expect(fallen.told).toBeCloseTo(told);
    },
  );

  it('are heard when they fall, after the platform where everyone waited', () => {
    const players = [playerWith(TRUTH), playerWith(0)];
    const round = { ...bluffRound(PROPOSALS, TRUTH), step: 'fall' as const };

    expect(fallsIn(players, round)).toStrictEqual([
      START_FALLS_AT,
      ...lieOrder(players, round).falls.values(),
    ]);
  });

  it('fall in an order that changes with the question, never with the votes', () => {
    const orders = Array.from({ length: 20 }, (_, i) => fallsAfter([0, 1], `Question ${i}`).order);

    expect(new Set(orders.map(String)).size).toBeGreaterThan(15);

    expect(fallsAfter([0, 0, 0]).order).toStrictEqual(fallsAfter([12, 7, TRUTH]).order);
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
