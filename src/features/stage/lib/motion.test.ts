import { describe, expect, it } from 'vite-plus/test';

import { RUN_SECONDS } from '@/features/game/lib/steps/run';
import type { Part } from '@/features/stage/lib/part';
import { PLATFORM_FRONT } from '@/features/stage/lib/platforms';

import { homeOf } from './layout';
import { poseOf } from './motion';
import { RULER } from './ruler/ruler';

const SURFACE = -5;

const faller = {
  step: 'reveal',
  home: [0, 5],
  target: [3, -6],
  outcome: 'falls',
  surface: SURFACE,
} satisfies Part;

const placeAt = (part: Part, seconds: number) => {
  const { x, z } = poseOf(part, seconds);

  return [x, z];
};

describe('someone who runs', () => {
  const runner = { ...faller, step: 'run' } satisfies Part;
  const last = { ...runner, turn: 1 };

  it('leaves at once when they were the fastest, and lands before the others', () => {
    expect(placeAt(runner, 0.5)).not.toStrictEqual([0, 5]);
    expect(placeAt(runner, 2)).toStrictEqual([3, -6]);
    expect(placeAt(last, 2)).not.toStrictEqual([3, -6]);
  });

  it('waits still when they were the last, and has landed when the platforms shake', () => {
    expect(poseOf(last, 0.9)).toMatchObject({ x: 0, y: 0, z: 5, stride: 0 });
    expect(poseOf(last, 3)).toMatchObject({ x: 3, z: -6, squash: expect.closeTo(1) });
  });
});

describe('someone who falls', () => {
  it('stands like a winner until their turn comes', () => {
    const late = { ...faller, actsAt: 2 } satisfies Part;

    for (const seconds of [0, 1, 1.99]) {
      expect(poseOf(late, seconds)).toStrictEqual(poseOf({ ...late, outcome: 'wins' }, seconds));
    }

    expect(poseOf(late, 3).y).toBeLessThan(SURFACE);
  });

  it('goes under, then comes back up about 1.7 seconds after they fell', () => {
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

const START = { front: 0.9, side: 7 };

const RUNS = [0, 5, 6, 11].flatMap(index =>
  [-RULER.endX, -3.3, 9.9, RULER.endX + 2].map(
    x =>
      ({
        step: 'run',
        home: homeOf(index),
        target: [x, PLATFORM_FRONT - 0.5],
        outcome: 'stays',
        surface: SURFACE,
      }) satisfies Part,
  ),
);

const isOverVoid = ({ x, z }: { x: number; z: number }) =>
  z > PLATFORM_FRONT && (z < START.front || Math.abs(x) > START.side);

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
      const { x, y, z, squash } = poseOf(run, RUN_SECONDS);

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
