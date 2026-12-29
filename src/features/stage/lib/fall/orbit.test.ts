import { describe, expect, it } from 'vite-plus/test';

import { choiceRound } from '@/features/game/lib/test-round';
import { PLATFORM } from '@/features/stage/lib/layout';
import { poseOf, type Part } from '@/features/stage/lib/motion';

import { holeOf } from './hole';
import { joinOrbit, SWIRL_SECONDS } from './orbit';

const FLOAT = -6;
const HOLE = holeOf(choiceRound(['A', 'B', 'C', 'D'], 0), 12);

const partsOf = (count: number) =>
  joinOrbit(
    Array.from(
      { length: count },
      (_, index) =>
        ({
          step: 'reveal',
          home: [0, 5],
          target: [(index % 4) * 6.6 - 9.9, PLATFORM.z],
          outcome: 'falls',
          actsAt: 1,
          surface: FLOAT,
        }) satisfies Part,
    ),
    HOLE,
  );

const gapsAt = (parts: Part[], seconds: number) => {
  const poses = parts.map(part => poseOf(part, seconds));

  return poses.flatMap(({ x, z }, index) =>
    poses.slice(index + 1).map(other => Math.hypot(other.x - x, other.z - z)),
  );
};

describe('someone who falls over the black hole', () => {
  const [faller] = partsOf(1);

  it('stands until their turn comes, then leaves without a jolt', () => {
    const { x, y, z } = poseOf(faller, 1);

    expect([x, y, z]).toStrictEqual([expect.closeTo(-9.9), 0, expect.closeTo(PLATFORM.z)]);

    const steps = Array.from({ length: 600 }, (_, index) => poseOf(faller, index / 100));

    const jumps = steps
      .slice(1)
      .map((pose, index) =>
        Math.hypot(pose.x - steps[index].x, pose.y - steps[index].y, pose.z - steps[index].z),
      );

    expect(Math.max(...jumps)).toBeLessThan(0.6);
  });

  it('sinks below the platforms before it goes round', () => {
    const drift = Array.from({ length: 240 }, (_, index) => poseOf(faller, 1 + index / 100));
    const beside = drift.find(({ x }) => Math.abs(x + 9.9) > PLATFORM.size[0] / 2);

    expect(beside?.y).toBeLessThan(-2);
  });

  it('then goes round the hole for good, at the height of the others', () => {
    const poses = Array.from({ length: 120 }, (_, index) =>
      poseOf(faller, 1 + SWIRL_SECONDS + index),
    );

    expect(Math.min(...poses.map(({ x }) => x))).toBeLessThan(-8);
    expect(Math.max(...poses.map(({ x }) => x))).toBeGreaterThan(8);
    expect(Math.min(...poses.map(({ z }) => z))).toBeLessThan(HOLE.z - 1.5);
    expect(Math.max(...poses.map(({ z }) => z))).toBeGreaterThan(HOLE.z + 1.5);
    expect(Math.max(...poses.map(({ y }) => Math.abs(y - FLOAT)))).toBeLessThan(0.3);
  });

  it('keeps its distance from the others, even when all twelve fall', () => {
    const parts = partsOf(12);

    for (let seconds = 4; seconds < 64; seconds += 0.5) {
      expect(Math.min(...gapsAt(parts, seconds))).toBeGreaterThan(1.8);
    }
  });

  it('gives a place on the orbit to those who fall only', () => {
    const [winner, loser] = joinOrbit([{ outcome: 'wins' }, { outcome: 'falls' }], HOLE);

    expect(winner).not.toHaveProperty('orbit');
    expect(loser).toHaveProperty('orbit.share', 0);
  });

  it('changes nothing in a world without a hole', () => {
    expect(joinOrbit([{ outcome: 'falls' }], null)).toStrictEqual([{ outcome: 'falls' }]);
  });
});
