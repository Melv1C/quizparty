import { describe, expect, it } from 'vite-plus/test';

import { RUN_TIME } from '@/features/game/lib/round-view';

import { homeOf, PLATFORM } from './layout';
import { poseOf, type Part } from './motion';
import { RULER } from './ruler';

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

const FRONT = PLATFORM.z + PLATFORM.size[1] / 2;
const START = { front: 0.9, side: 7 };

const RUNS = [0, 5, 6, 11].flatMap(index =>
  [-RULER.endX, -3.3, 9.9, RULER.endX + 2].map(
    x =>
      ({
        step: 'run',
        home: homeOf(index),
        target: [x, FRONT - 0.5],
        outcome: 'stays',
        surface: SURFACE,
      }) satisfies Part,
  ),
);

const isOverVoid = ({ x, z }: { x: number; z: number }) =>
  z > FRONT && (z < START.front || Math.abs(x) > START.side);

const MOMENTS = Array.from({ length: 120 }, (_, i) => i * 0.02);

describe('the run to the answers', () => {
  it('leaps over the void, never walks on it', () => {
    const overVoid = RUNS.flatMap(run => MOMENTS.map(seconds => poseOf(run, seconds))).filter(
      pose => isOverVoid(pose),
    );

    expect(overVoid.length).toBeGreaterThan(0);
    expect(Math.min(...overVoid.map(({ y }) => y))).toBeGreaterThan(0.3);
  });

  it('ends on the spot of each answer, before the platforms begin to shake', () => {
    for (const run of RUNS) {
      const { x, y, z, squash } = poseOf(run, RUN_TIME / 1000);

      expect([x, y, z]).toStrictEqual([run.target[0], 0, run.target[1]]);
      expect(squash).toBeCloseTo(1);
    }
  });

  it('leaves those without an answer at home', () => {
    const home = homeOf(4);

    const poses = MOMENTS.map(seconds =>
      poseOf({ step: 'run', home, target: homeOf(4), outcome: 'falls', surface: SURFACE }, seconds),
    );

    for (const { x, y, z, stride } of poses) {
      expect([x, y, z, stride]).toStrictEqual([home[0], 0, home[1], 0]);
    }
  });
});
