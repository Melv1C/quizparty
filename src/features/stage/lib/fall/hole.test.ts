import { Object3D, Vector3 } from 'three';
import { describe, expect, it } from 'vite-plus/test';

import type { RoundView } from '@/features/game/lib/round-view';
import { choiceRound, numberRound, playerWith, textRound } from '@/features/game/lib/test-round';
import { PLATFORM } from '@/features/stage/lib/platforms';
import { setOf } from '@/features/stage/lib/sets/set-of';

import { BELOW_ORBIT, holeOf, pullAway } from './hole';

const holeIn = (round: RoundView, count: number) =>
  holeOf(
    setOf(
      Array.from({ length: count }, () => playerWith(null)),
      round,
    ),
  );

const HOLE = holeIn(choiceRound(['A', 'B', 'C', 'D'], 0), 12);
const FROM = [-9.9, 0, PLATFORM.z] satisfies [number, number, number];

describe('a platform over the black hole', () => {
  it('leaves from its place', () => {
    const platform = new Object3D();

    pullAway(platform, { from: FROM, hole: HOLE, progress: 0 });

    expect(platform.position.distanceTo(new Vector3(...FROM))).toBeCloseTo(0);
    expect(platform.scale.x).toBe(1);
  });

  it('sinks before it goes aside', () => {
    const platform = new Object3D();

    pullAway(platform, { from: FROM, hole: HOLE, progress: 0.4 });

    expect(platform.position.y).toBeLessThan(-3.5);

    expect(
      platform.position.distanceTo(new Vector3(-9.9, platform.position.y, PLATFORM.z)),
    ).toBeLessThan(3);
  });

  it('ends in the hole', () => {
    const platform = new Object3D();

    pullAway(platform, { from: FROM, hole: HOLE, progress: 1 });

    expect(platform.position.x).toBeCloseTo(0);
    expect(platform.position.y).toBeCloseTo(BELOW_ORBIT.y);
    expect(platform.position.z).toBeCloseTo(HOLE.z + BELOW_ORBIT.z);
    expect(platform.visible).toBe(false);
  });
});

describe('the black hole', () => {
  it('comes nearer when the blocks of the texts stand nearer', () => {
    const few = holeIn(textRound('oui'), 6);
    const many = holeIn(textRound('oui'), 12);

    expect(holeIn(numberRound(3), 12)).toStrictEqual(HOLE);
    expect(few.z).toBeGreaterThan(HOLE.z);
    expect(many.z).toBeGreaterThan(few.z);
  });
});
