import { describe, expect, it } from 'vite-plus/test';

import { fitLines } from './fit-lines';

const BOARD = { width: 560, height: 205, largest: 120 };

const fit = (text: string) =>
  fitLines(text, { ...BOARD, widthOf: line => line.length * 65, measuredAt: 100 });

describe(fitLines, () => {
  it.each([
    ['PUMA', ['PUMA']],
    ['UN TROUPEAU DE BISONS ROUX', ['UN TROUPEAU', 'DE BISONS', 'ROUX']],
    ['ANTICONSTITUTIONNELLEMENTS', ['ANTICONSTITUTIONNELLEMENTS']],
    ['HUIT TONNES DE CHOCOLAT', ['HUIT TONNES', 'DE CHOCOLAT']],
    ['CHAUVE-SOURIS DES CAVERNES', ['CHAUVE-SOURIS', 'DES CAVERNES']],
  ])('writes %j on %j, never cutting a word', (text, lines) => {
    const fitted = fit(text);

    expect(fitted.lines).toStrictEqual(lines);

    expect(Math.max(...lines.map(line => line.length)) * 0.65 * fitted.size).toBeLessThanOrEqual(
      BOARD.width + 0.01,
    );
  });
});
