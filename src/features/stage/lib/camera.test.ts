import { describe, expect, it } from 'vite-plus/test';

import { shotAt } from './camera';

const LEFT_PLATFORM = -9.9;

describe(shotAt, () => {
  it('the fall shows every platform while the wrong ones fall, then the reveal shows the right one', () => {
    const scene = { type: 'choice', focusX: LEFT_PLATFORM, frame: null } as const;

    expect(shotAt({ ...scene, step: 'fall' }, 2.9).target[0]).toBe(0);

    expect(shotAt({ ...scene, step: 'reveal' }, 0).target[0]).toBeLessThan(-4);
  });

  it('a reveal without a single right place keeps everyone in view', () => {
    const reveal = { step: 'reveal', type: 'text', focusX: null, frame: null } as const;

    expect(shotAt(reveal, 3)).toStrictEqual(shotAt(reveal, 0.5));
  });

  it('the podium shows the third, the second, the winner, then all of them', () => {
    const podium = { step: 'podium', type: 'choice', focusX: 0, frame: null } as const;
    const [third, second, first, all] = [0.5, 2.1, 3.7, 7].map(seconds => shotAt(podium, seconds));

    expect(third.target[0]).toBeGreaterThan(0);

    expect(second.target[0]).toBeLessThan(0);

    expect(first.target[0]).toBe(0);

    expect(all.camera[2]).toBeGreaterThan(first.camera[2]);
  });
});
