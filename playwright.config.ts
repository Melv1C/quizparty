import { randomUUID } from 'node:crypto';

import { defineConfig, devices } from '@playwright/test';

import { loadEnvFiles } from './scripts/env-files';
import { DEFAULT_BASE_URL, portOf } from './src/lib/base-url';

loadEnvFiles();

const port = 10_000 + (portOf(process.env.BASE_URL ?? DEFAULT_BASE_URL) % 1000);
const baseURL = `http://localhost:${port}`;

const seed = process.env.DRAW_SEED || randomUUID();

export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  // WARNING: stage.spec.ts renders 3D in software: more workers starve it until it times out
  workers: 1,
  // WARNING: the default 5 seconds are shorter than the reveal and the ranking
  expect: { timeout: 20_000 },
  reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : 'list',
  use: {
    ...devices['Desktop Chrome'],
    baseURL,
    locale: 'fr-BE',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    // WARNING: without a graphics chip, the 3D slows every page down until the tests miss what they wait for
    launchOptions: { args: ['--disable-3d-apis'] },
  },
  webServer: {
    command: 'vp build && node .output/server/index.mjs',
    url: baseURL,
    // WARNING: a token from a local .env would open real GitHub issues
    env: { BASE_URL: baseURL, PORT: String(port), GITHUB_REPORT_TOKEN: '', DRAW_SEED: seed },
    // WARNING: a reused server could run another build than the one under test
    reuseExistingServer: false,
    timeout: 180_000,
  },
});
