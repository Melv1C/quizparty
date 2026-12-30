import { readFileSync } from 'node:fs';

import { describe, expect, it } from 'vite-plus/test';

import { MEDALS, PAINT } from './paint';

const STYLES = readFileSync('src/styles.css', 'utf8');

describe('the paints', () => {
  it.each([
    ['ink', PAINT.ink],
    ['wall', PAINT.wall],
    ['sun', PAINT.sun],
    ['cream', PAINT.cream],
    ['coral', PAINT.coral],
    ['leaf', PAINT.leaf],
    ['gold', MEDALS[1]],
    ['silver', MEDALS[2]],
    ['bronze', MEDALS[3]],
  ])('are the same in the drawings and in the %s token', (token, paint) => {
    expect(STYLES).toContain(`--${token}: ${paint};`);
  });
});
