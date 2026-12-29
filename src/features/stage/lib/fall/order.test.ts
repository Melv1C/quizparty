import { describe, expect, it } from 'vite-plus/test';

import { bluffRound, choiceRound, playerWith } from '@/features/game/lib/test-round';

import { blockOrder, lieOrder, platformOrder } from './order';

describe('the wrong platforms', () => {
  it.each([
    { choices: ['Vrai', 'Faux'], rightAnswer: 0, wrong: [1] },
    { choices: ['A', 'B', 'C', 'D'], rightAnswer: 2, wrong: [0, 1, 3] },
  ])(
    'all fall one by one before the answer is told: $choices',
    ({ choices, rightAnswer, wrong }) => {
      const round = choiceRound(choices, rightAnswer);
      const { falls, toldAt } = platformOrder(round);
      const times = [...falls.values()];

      expect(new Set(falls.keys())).toStrictEqual(new Set(wrong));
      expect(new Set(times).size).toBe(wrong.length);
      expect(Math.max(...times)).toBeLessThan(toldAt);
    },
  );

  it('fall in an order that changes with the question', () => {
    const round = choiceRound(['A', 'B', 'C', 'D'], 0);

    const orders = Array.from({ length: 20 }, (_, i) =>
      [...platformOrder({ ...round, text: `Question ${i}` }).falls.keys()].join(','),
    );

    expect(new Set(orders).size).toBeGreaterThan(3);
  });
});

describe('the lies of a bluff', () => {
  const PROPOSALS = Array.from({ length: 13 }, (_, index) => `Proposition ${index}`);
  const TRUTH = 4;

  const fallsAfter = (votes: number[], text = 'Question') => {
    const { falls, toldAt: told } = lieOrder(
      votes.map(vote => playerWith(vote)),
      { ...bluffRound(PROPOSALS, TRUTH), text },
    );

    const inTime = [...falls].toSorted(([, a], [, b]) => a - b);
    const nextTimes = inTime.slice(1).map(([, time]) => time);

    return {
      order: inTime.map(([lie]) => lie),
      waits: inTime.map(([lie, time], rank) => ({ lie, wait: (nextTimes[rank] ?? told) - time })),
    };
  };

  it.each([[[TRUTH, 0, 1, 2, 3, 0, 0]], [[0, 1, 2, 3, 5, 6, 7, 8, 9, 10, 11]]])(
    'all fall one by one, and leave more time to read who trapped someone: %j',
    votes => {
      const { order, waits } = fallsAfter(votes);
      const steady = waits.toSpliced(-2, 1);

      const waitsAfter = (isVoted: boolean) =>
        steady.filter(({ lie }) => votes.includes(lie) === isVoted).map(({ wait }) => wait);

      expect(order.toSorted((a, b) => a - b)).toStrictEqual(
        PROPOSALS.map((_, index) => index).filter(index => index !== TRUTH),
      );

      expect(Math.min(...waitsAfter(false))).toBeGreaterThan(0);
      expect(Math.min(...waitsAfter(true))).toBeGreaterThan(Math.max(...waitsAfter(false)) + 0.2);
    },
  );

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
