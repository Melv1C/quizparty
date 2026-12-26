import { describe, expect, it } from 'vite-plus/test';

import { popOf } from './gain';

describe(popOf, () => {
  it('shows the points just after they were won', () => {
    expect(popOf(0.2)).toBe(0);
    expect(popOf(0.4)).toBeGreaterThan(0);
    expect(popOf(2)).toBeCloseTo(1);
  });
});
