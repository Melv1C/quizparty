import { describe, expect, it } from 'vite-plus/test';

import type { RoundView } from '@/features/game/lib/round-view';
import { choiceRound, textRound } from '@/features/game/lib/test-round';

import { shotOf } from './camera';
import { setOf } from './sets/set-of';

const usualShot = (round: RoundView, seconds: number) =>
  shotOf({ shotAt: setOf([], round).shotAt, frame: null }, seconds, 16 / 9);

describe('the usual shots', () => {
  it('the fall shows every platform while the wrong ones fall, then the reveal shows the right one', () => {
    const round = choiceRound(['A', 'B', 'C', 'D'], 0);

    expect(usualShot({ ...round, step: 'fall' }, 2.9).target[0]).toBe(0);

    expect(usualShot(round, 0).target[0]).toBeLessThan(-4);
  });

  it('the podium shows the third, the second, the winner, then all of them', () => {
    const podium = { ...textRound('oui'), step: 'podium' } as const;

    const [third, second, first, all] = [0.5, 2.1, 3.7, 7].map(seconds =>
      usualShot(podium, seconds),
    );

    expect(third.target[0]).toBeGreaterThan(0);

    expect(second.target[0]).toBeLessThan(0);

    expect(first.target[0]).toBe(0);

    expect(all.camera[2]).toBeGreaterThan(first.camera[2]);
  });
});
