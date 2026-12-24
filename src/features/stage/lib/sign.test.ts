import { describe, expect, it } from 'vite-plus/test';

import { signLines } from './sign';

describe(signLines, () => {
  it.each([
    ['Victor Hugo', ['Victor Hugo']],
    ['Antoine de Saint-Exupéry', ['Antoine de', 'Saint-Exupéry']],
    ['Le dioxyde de carbone et de l’eau', ['Le dioxyde de', 'carbone et d…']],
    ['anticonstitutionnellement', ['anticonstitut', 'ionnellement']],
  ])('writes %j on %j', (text, lines) => {
    expect(signLines(text)).toStrictEqual(lines);
  });
});
