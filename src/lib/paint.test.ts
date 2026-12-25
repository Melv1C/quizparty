import { readFileSync } from 'node:fs';

import { describe, expect, it } from 'vite-plus/test';

import { PAINT } from './paint';

const STYLES = readFileSync('src/styles.css', 'utf8');

describe('the paints', () => {
  it.each([
    ['background', PAINT.sun],
    ['foreground', PAINT.ink],
    ['primary', PAINT.wall],
    ['success', PAINT.leaf],
    ['secondary', PAINT.cream],
  ])('are the same in the drawings and in the %s token', (token, paint) => {
    expect(STYLES).toContain(`--${token}: ${paint};`);
  });
});
