import tailwindcss from '@tailwindcss/vite';
import { tanstackStart } from '@tanstack/react-start/plugin/vite';
import viteReact from '@vitejs/plugin-react';
import { nitro } from 'nitro/vite';
import { defineConfig, loadEnv } from 'vite-plus';

import { BUILD_OUTPUT, GENERATED, lint } from './lint.config';
import { DEFAULT_BASE_URL, portOf } from './src/lib/base-url';

export default defineConfig(({ mode }) => {
  const { BASE_URL = DEFAULT_BASE_URL } = loadEnv(mode, process.cwd(), '');
  const listen = { port: portOf(BASE_URL), strictPort: true };

  return {
    server: listen,
    preview: listen,
    resolve: { tsconfigPaths: true },
    plugins: [
      tailwindcss(),
      tanstackStart({ srcDirectory: 'src' }),
      // WARNING: React's Vite plugin must come after the Start plugin
      viteReact(),
      nitro({
        preset: 'node-server',
        compressPublicAssets: true,
        features: { websocket: true },
        plugins: ['./src/server/body-limit.ts', './src/server/request-limit.ts'],
        handlers: [{ route: '/ws', handler: './src/server/ws.ts', ws: true }],
      }),
    ],

    test: {
      include: ['src/**/*.test.ts'],
      environment: 'node',
    },

    lint,

    fmt: {
      printWidth: 100,
      singleQuote: true,
      trailingComma: 'all',
      arrowParens: 'avoid',
      sortPackageJson: false,
      sortImports: true,
      ignorePatterns: [...GENERATED, ...BUILD_OUTPUT, 'bun.lock'],
    },

    staged: {
      '*': 'vp check --fix',
    },
  };
});
