import { describe, expect, it } from 'vite-plus/test';

import { popOf } from './gain';

describe(popOf, () => {
  it('waits until the scene has shown who is right', () => {
    expect(popOf(1.3, 1.3)).toBe(0);
    expect(popOf(2, 2)).toBeCloseTo(1);
  });

  it('shows at once the points given later in the reveal', () => {
    expect(popOf(6, 0)).toBe(0);
    expect(popOf(6.1, 0.1)).toBeGreaterThan(0);
  });
});
