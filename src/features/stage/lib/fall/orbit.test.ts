import { describe, expect, it } from 'vite-plus/test';

import { choiceRound, playerWith, textRound } from '@/features/game/lib/test-round';
import { poseOf } from '@/features/stage/lib/motion';
import type { Part } from '@/features/stage/lib/part';
import { PLATFORM } from '@/features/stage/lib/platforms';
import { setOf } from '@/features/stage/lib/sets/set-of';

import { holeOf, type Hole } from './hole';
import { joinOrbit } from './orbit';
import { SWIRL_SECONDS } from './swirl';

const FLOAT = -6;
const PLAYERS = Array.from({ length: 12 }, () => playerWith(null));
const HOLE = holeOf(setOf(PLAYERS, choiceRound(['A', 'B', 'C', 'D'], 0)));
const HOLE_OF_BLOCKS = holeOf(setOf(PLAYERS, textRound('oui')));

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

  it('stands until their turn comes', () => {
    const { x, y, z } = poseOf(faller, 1);

    expect([x, y, z]).toStrictEqual([expect.closeTo(-9.9), 0, expect.closeTo(PLATFORM.z)]);
  });

  it.each([
    { from: 'the front of a platform', target: [-9.9, -3.5], hole: HOLE },
    { from: 'the back of a platform', target: [9.9, -8.4], hole: HOLE },
    { from: 'the start platform', target: [-5.5, 5.7], hole: HOLE },
    { from: 'a block at the back', target: [-9.8, -4.2], hole: HOLE_OF_BLOCKS },
    { from: 'a block at the front', target: [9.8, 2.4], hole: HOLE_OF_BLOCKS },
  ] satisfies { from: string; target: Part['target']; hole: Hole }[])(
    'spins away slowly from $from, and never far',
    ({ target, hole }) => {
      const swirls = [0, 1, 2, 3, 4, 5, 6, 7].map(eighth => {
        const orbit = { hole, share: eighth / 8 };

        return Array.from({ length: 300 }, (_, index) =>
          poseOf({ ...faller, target, orbit }, 1 + index / 100),
        );
      });

      const speeds = swirls.flatMap(poses =>
        poses
          .slice(1)
          .map(({ x, y, z }, index) =>
            Math.hypot(x - poses[index].x, y - poses[index].y, z - poses[index].z),
          ),
      );

      expect(Math.max(...swirls.flat().map(({ x }) => Math.abs(x)))).toBeLessThan(12);
      expect(Math.max(...speeds) * 100).toBeLessThan(45);
    },
  );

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
