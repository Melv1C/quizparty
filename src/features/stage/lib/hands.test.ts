import { describe, expect, it } from 'vite-plus/test';

import { handsOf } from './hands';
import type { Part } from './motion';

const HEAD_HEIGHT = 1.75;
const NAME_HEIGHT = 2.95;

const partIn = (step: Part['step'], outcome: Part['outcome']) =>
  ({ step, home: [0, 0], target: [0, 0], outcome, surface: -5 }) satisfies Part;

const RUN = { ...partIn('run', 'stays'), home: [0, 5], target: [0, -6] } satisfies Part;

describe(handsOf, () => {
  it('swing in turn during the run, then rest once everyone has arrived', () => {
    const [left, right] = handsOf(RUN, 0.25);

    expect(left[2]).toBeGreaterThan(right[2] + 0.5);

    const [leftAfter, rightAfter] = handsOf(RUN, 3);

    expect(leftAfter[2]).toBeCloseTo(rightAfter[2]);
  });

  it('go up during the leap over the void', () => {
    const hands = handsOf(RUN, 1.2);

    expect(Math.min(...hands.map(([, y]) => y))).toBeGreaterThan(HEAD_HEIGHT);
  });

  it.each(['reveal', 'podium'] as const)('go up for a win: %s', step => {
    const hands = handsOf(partIn(step, 'wins'), 2);

    expect(Math.min(...hands.map(([, y]) => y))).toBeGreaterThan(HEAD_HEIGHT);
  });

  it('flail during a fall, one up when the other is down', () => {
    const fall = partIn('reveal', 'falls');
    const [left, right] = handsOf(fall, 0.065);
    const [leftNext, rightNext] = handsOf(fall, 0.2);

    expect(left[1]).toBeGreaterThan(right[1] + 0.5);
    expect(leftNext[1]).toBeLessThan(rightNext[1] - 0.5);
  });

  it('paddle softly once their player is back up', () => {
    const heights = [2.5, 2.6, 2.7, 2.8, 2.9, 3].flatMap(seconds =>
      handsOf(partIn('reveal', 'falls'), seconds).map(([, y]) => y),
    );

    expect(Math.max(...heights)).toBeLessThan(HEAD_HEIGHT);
    expect(Math.max(...heights) - Math.min(...heights)).toBeLessThan(0.5);
  });

  it('hold the sign of a free-text answer, until its player falls', () => {
    const holding = { isHolding: true } as const;
    const held = handsOf({ ...partIn('question', 'falls'), ...holding }, 1);

    expect(handsOf({ ...partIn('reveal', 'wins'), ...holding }, 1)).toStrictEqual(held);
    expect(Math.min(...held.map(([, y]) => y))).toBeGreaterThan(NAME_HEIGHT);

    const falling = partIn('reveal', 'falls');

    expect(handsOf({ ...falling, ...holding }, 1)).toStrictEqual(handsOf(falling, 1));
  });
});
