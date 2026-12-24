import { defineConfig, devices } from '@playwright/test';

import { loadEnvFiles } from './scripts/env-files';
import { DEFAULT_BASE_URL, portOf } from './src/lib/base-url';

loadEnvFiles();

const port = 10_000 + (portOf(process.env.BASE_URL ?? DEFAULT_BASE_URL) % 1000);
const baseURL = `http://localhost:${port}`;

export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  // WARNING: each TV page renders 3D in software: a third worker starves them all until they time out
  workers: process.env.CI ? 1 : 2,
  reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : 'list',
  use: {
    ...devices['Desktop Chrome'],
    baseURL,
    locale: 'fr-BE',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  webServer: {
    command: 'vp build && node .output/server/index.mjs',
    url: baseURL,
    env: { BASE_URL: baseURL, PORT: String(port) },
    // WARNING: a reused server could run another build than the one under test
    reuseExistingServer: false,
    timeout: 180_000,
  },
});
