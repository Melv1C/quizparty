// WARNING: no imports from node_modules: this runs before `vp install`
import { existsSync } from 'node:fs';

import { ENV_FILES } from './env-files';

const command = process.argv.at(2);

if (command !== 'dev' && command !== 'check') {
  throw new Error('Usage: vpx scripts/preflight.ts <dev|check>');
}

const missing: string[] = [];

if (!existsSync('node_modules/.bin/vp')) {
  missing.push('node_modules');
}

if (command === 'dev' && !ENV_FILES.some(file => existsSync(file))) {
  missing.push('.env');
}

if (missing.length > 0) {
  console.error(
    `This checkout is not set up (missing ${missing.join(', ')}).\n` +
      'Run `vp install && vp run worktree:setup`, then try again.',
  );

  process.exitCode = 1;
}
