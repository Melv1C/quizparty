import { describe, expect, it } from 'vite-plus/test';

import { missingSetup } from './preflight';

describe(missingSetup, () => {
  it('finds nothing missing in a set-up worktree', () => {
    const ready = { dependencies: true, envFile: true };

    expect(missingSetup('dev', ready)).toStrictEqual([]);
    expect(missingSetup('check', ready)).toStrictEqual([]);
  });

  it('needs .env for dev, whose port comes from BASE_URL, but not for check, as in CI', () => {
    const fresh = { dependencies: false, envFile: false };

    expect(missingSetup('dev', fresh)).toStrictEqual(['node_modules', '.env']);
    expect(missingSetup('check', fresh)).toStrictEqual(['node_modules']);
  });
});
