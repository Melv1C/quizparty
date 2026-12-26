import { describe, expect, it } from 'vite-plus/test';

import { poseOf, type Part } from './motion';

const SURFACE = -5;

const faller = {
  step: 'reveal',
  home: [0, 5],
  target: [3, -6],
  outcome: 'falls',
  surface: SURFACE,
} satisfies Part;

describe('someone who falls', () => {
  it('goes under, then comes back up about 1.7 seconds after the reveal began', () => {
    expect(poseOf(faller, 1.6).y).toBeLessThan(SURFACE - 5);

    expect(poseOf(faller, 2.3).y).toBeGreaterThan(SURFACE - 0.5);
  });

  it('floats in place until the next question', () => {
    for (const seconds of [3, 7.3, 14.9, 21]) {
      const { x, y, z } = poseOf(faller, seconds);

      expect([x, z]).toStrictEqual([3, -6]);
      expect(Math.abs(y - SURFACE)).toBeLessThan(0.3);
    }
  });

  it('comes back up elsewhere when nothing can be seen where they fell', () => {
    const { x, z } = poseOf({ ...faller, afloat: [-7, -4] }, 3);

    expect([x, z]).toStrictEqual([-7, -4]);
  });
});
