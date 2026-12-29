import { describe, expect, it } from 'vite-plus/test';

import { formatNumber, parseNumber } from '@/features/game/lib/number';

describe(parseNumber, () => {
  it.each([
    ['1889', 1889],
    [' 42,195 ', 42.195],
    ['-39', -39],
    ['-0,5', -0.5],
    ['10 000', 10_000],
    ['3.5', 3.5],
  ])('reads %j', (text, number) => {
    expect(parseNumber(text)).toBe(number);
  });

  it.each([
    '',
    ' ',
    '-',
    'abc',
    '12 km',
    '1,2,3',
    ',5',
    '5,',
    '1-2',
    '1e3',
    '0x10',
    '70.000',
    '42.195',
  ])('refuses %j', text => {
    expect(parseNumber(text)).toBeNull();
  });
});

describe(formatNumber, () => {
  it('writes a number the French way, and a year without a space', () => {
    expect(formatNumber(1889)).toBe('1889');
    expect(formatNumber(-38.83)).toBe('-38,83');
    expect(formatNumber(1_250_000)).toBe('1\u202F250\u202F000');
  });
});
