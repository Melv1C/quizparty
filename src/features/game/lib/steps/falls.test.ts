import { describe, expect, it } from 'vite-plus/test';

import { lieFalls } from './falls';

describe('the fall of the lies', () => {
  it.each([[[0, 0, 3]], [[2, 0, 1, 0]], [[1, 1, 1, 1, 1, 1, 1, 0]]])(
    'tells the truth at the same time in any order of %j',
    votes => {
      const { toldAt } = lieFalls(votes);

      expect(lieFalls(votes.toReversed()).toldAt).toBeCloseTo(toldAt);

      expect(lieFalls(votes.toSorted((a, b) => a - b)).toldAt).toBeCloseTo(toldAt);
    },
  );
});
