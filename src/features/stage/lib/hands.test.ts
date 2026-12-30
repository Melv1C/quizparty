import { describe, expect, it } from 'vite-plus/test';

import type { Part } from '@/features/stage/lib/part';

import { handsOf } from './hands';
import { poseOf } from './motion';

const HEAD_HEIGHT = 1.75;
const NAME_HEIGHT = 2.95;

const partIn = (step: Part['step'], outcome: Part['outcome']) =>
  ({ step, home: [0, 0], target: [0, 0], outcome, surface: -5 }) satisfies Part;

const handsIn = (part: Part, seconds: number) =>
  handsOf(poseOf(part, seconds), { seconds, isHolding: part.isHolding });

const RUN = { ...partIn('run', 'stays'), home: [0, 5], target: [0, -6] } satisfies Part;

describe('the hands of a character', () => {
  it('swing in turn during the run, then rest once everyone has arrived', () => {
    const [left, right] = handsIn(RUN, 0.1);

    expect(left[2]).toBeGreaterThan(right[2] + 0.5);

    const [leftAfter, rightAfter] = handsIn(RUN, 3);

    expect(leftAfter[2]).toBeCloseTo(rightAfter[2]);
  });

  it('go up during the leap over the void', () => {
    const hands = handsIn(RUN, 1.2);

    expect(Math.min(...hands.map(([, y]) => y))).toBeGreaterThan(HEAD_HEIGHT);
  });

  it.each(['reveal', 'podium'] as const)('go up for a win: %s', step => {
    const hands = handsIn(partIn(step, 'wins'), 2);

    expect(Math.min(...hands.map(([, y]) => y))).toBeGreaterThan(HEAD_HEIGHT);
  });

  it('flail during a fall, one up when the other is down', () => {
    const fall = partIn('reveal', 'falls');
    const [left, right] = handsIn(fall, 0.065);
    const [leftNext, rightNext] = handsIn(fall, 0.2);

    expect(left[1]).toBeGreaterThan(right[1] + 0.5);
    expect(leftNext[1]).toBeLessThan(rightNext[1] - 0.5);
  });

  it('paddle softly once their player is back up', () => {
    const heights = [2.5, 2.6, 2.7, 2.8, 2.9, 3].flatMap(seconds =>
      handsIn(partIn('reveal', 'falls'), seconds).map(([, y]) => y),
    );

    expect(Math.max(...heights)).toBeLessThan(HEAD_HEIGHT);
    expect(Math.max(...heights) - Math.min(...heights)).toBeLessThan(0.5);
  });

  it('hold the sign of a free-text answer, until its player falls', () => {
    const holding = { isHolding: true } as const;
    const held = handsIn({ ...partIn('question', 'falls'), ...holding }, 1);

    expect(handsIn({ ...partIn('reveal', 'wins'), ...holding }, 1)).toStrictEqual(held);
    expect(Math.min(...held.map(([, y]) => y))).toBeGreaterThan(NAME_HEIGHT);

    const falling = partIn('reveal', 'falls');

    expect(handsIn({ ...falling, ...holding }, 1)).toStrictEqual(handsIn(falling, 1));
  });
});
