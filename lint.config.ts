import type { OxlintConfig } from 'vite-plus/lint';

import { LANDMINES_RULES } from './lint/landmines';
import { OXLINT_OFF, OXLINT_SETTINGS, TEST_RELAXED } from './lint/oxlint';
import { PACKAGE_RULES, PLAYWRIGHT_RULES, VITEST_PLAYWRIGHT_TWINS } from './lint/packages';

export const GENERATED = ['src/routeTree.gen.ts'];
export const BUILD_OUTPUT = ['.output/**', '.nitro/**', '.tanstack/**', 'dist/**'];

const DRAW_MESSAGE = 'Draw with src/server/draw.ts, which a seed can repeat.';

export const lint = {
  plugins: [
    'eslint',
    'typescript',
    'react',
    'unicorn',
    'oxc',
    'import',
    'promise',
    'vitest',
    'jsx-a11y',
    'node',
  ],
  jsPlugins: [
    { name: 'vite-plus', specifier: 'vite-plus/oxlint-plugin' },
    { name: 'tanstack-router', specifier: '@tanstack/eslint-plugin-router' },
    { name: 'zod', specifier: 'eslint-plugin-zod' },
    { name: 'playwright', specifier: 'eslint-plugin-playwright' },
    { name: 'better-tailwindcss', specifier: 'eslint-plugin-better-tailwindcss' },
    { name: 'shadcn', specifier: '@shadcn/lint' },
    { name: 'react-x', specifier: '@eslint-react/eslint-plugin' },
    { name: 'landmines', specifier: '@interfere/landmines' },
  ],
  categories: {
    correctness: 'error',
    suspicious: 'error',
    pedantic: 'error',
    perf: 'error',
    style: 'error',
    restriction: 'error',
  },
  options: { typeAware: true, typeCheck: true },
  settings: { 'better-tailwindcss': { entryPoint: 'src/styles.css' } },
  ignorePatterns: [...GENERATED, ...BUILD_OUTPUT, 'src/components/ui/**', 'public/**'],
  rules: { ...OXLINT_OFF, ...OXLINT_SETTINGS, ...PACKAGE_RULES, ...LANDMINES_RULES },
  overrides: [
    { files: ['**/*.test.ts', 'e2e/**'], rules: TEST_RELAXED },
    { files: ['**/*.tsx', 'vite.config.ts'], rules: { 'eslint/max-lines-per-function': 'off' } },
    {
      files: ['src/**'],
      excludeFiles: ['src/server/**', 'src/features/game/engine/**', '**/*.test.ts'],
      rules: {
        'eslint/no-restricted-imports': [
          'error',
          {
            patterns: [
              {
                group: ['**/engine/**', '@/server/**'],
                message: 'The right answers stay on the server.',
              },
            ],
          },
        ],
      },
    },
    {
      files: ['src/server/**'],
      excludeFiles: ['src/server/draw.ts'],
      rules: {
        'eslint/no-restricted-imports': [
          'error',
          {
            paths: ['node:crypto', 'crypto'].map(name => ({
              name,
              importNames: ['randomInt'],
              message: DRAW_MESSAGE,
            })),
          },
        ],
        'eslint/no-restricted-properties': [
          'error',
          { object: 'Math', property: 'random', message: DRAW_MESSAGE },
          { object: 'crypto', property: 'randomInt', message: DRAW_MESSAGE },
        ],
      },
    },
    { files: ['src/server/questions/**'], rules: { 'eslint/max-lines': 'off' } },
    { files: ['src/routes/**'], rules: { 'react/only-export-components': 'off' } },
    { files: ['src/features/stage/**'], rules: { 'react/no-unknown-property': 'off' } },
    {
      files: ['scripts/**', '*.config.ts', 'src/server/ws.ts'],
      rules: { 'node/no-process-env': 'off' },
    },
    { files: ['*.config.ts', 'src/server/**'], rules: { 'import/no-default-export': 'off' } },
    { files: ['scripts/**'], rules: { 'node/no-sync': 'off' } },
    { files: ['e2e/**', 'scripts/**'], rules: { 'eslint/no-await-in-loop': 'off' } },
    {
      files: ['e2e/**'],
      rules: {
        ...PLAYWRIGHT_RULES,
        'playwright/expect-expect': ['error', { assertFunctionPatterns: ['^expect'] }],
        ...VITEST_PLAYWRIGHT_TWINS,
        'landmines/test-file-names': 'off',
      },
    },
  ],
} satisfies OxlintConfig;
