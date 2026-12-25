import { describe, expect, it } from 'vite-plus/test';

import { layRuler, standOn } from './ruler';

describe(layRuler, () => {
  it('spreads the numbers in proportion, at their place between the marks', () => {
    const { xOf, marks } = layRuler([300, 320, 340]);
    const mark = marks.find(({ label }) => label === '330');

    expect(xOf(320)).toBeCloseTo((xOf(300) + xOf(340)) / 2);
    expect(xOf(340) - xOf(300)).toBeGreaterThan(15);
    expect(mark?.x).toBeCloseTo((xOf(320) + xOf(340)) / 2);
  });

  it('keeps ordinary guesses on the scale when others are very close', () => {
    const { xOf } = layRuler([1880, 1888, 1889, 1890]);

    expect(xOf(1889) - xOf(1888)).toBeCloseTo(xOf(1890) - xOf(1889));
    expect(xOf(1888) - xOf(1880)).toBeCloseTo(8 * (xOf(1890) - xOf(1889)));
  });

  it('keeps an extreme number on the ruler without flattening the others', () => {
    const calm = layRuler([300, 320, 340]);
    const { xOf } = layRuler([-7_000_000, 300, 320, 340, 9000, 5_000_000]);

    expect(xOf(340) - xOf(300)).toBeCloseTo(calm.xOf(340) - calm.xOf(300));
    expect(xOf(-7_000_000)).toBeLessThan(xOf(300) - 2);
    expect(xOf(9000)).toBeGreaterThan(xOf(340) + 2);
    expect(xOf(5_000_000)).toBeGreaterThan(xOf(9000));
  });

  it('keeps every number between its ends', () => {
    const numbers = [-9e14, -4e6, 7, 8, 9, 10, 4e6, 9e14];
    const { xOf } = layRuler(numbers);

    for (const x of numbers.map(number => xOf(number))) {
      expect(Math.abs(x)).toBeLessThan(16);
    }
  });

  it('holds a single number, and none', () => {
    expect(layRuler([1889, 1889]).xOf(1889)).toBe(0);
    expect(layRuler([]).marks).toStrictEqual([]);
  });

  it('draws a readable number of marks, whatever the scale', () => {
    for (const numbers of [[0.1, 0.2], [-1e15, 1e15], [1e14, 1e14 - 1], [1066, 2024], [7]]) {
      const { marks } = layRuler(numbers);
      const labels = marks.filter(({ label }) => label !== null);

      expect(labels.length).toBeGreaterThan(2);
      expect(labels.length).toBeLessThan(12);
      expect(marks.length).toBeLessThan(60);
    }
  });
});

describe(standOn, () => {
  it('queues the players who would hide each other, and leaves out those without a number', () => {
    const ruler = layRuler([300, 340]);

    expect(standOn(ruler, [300, 300, 340, null])).toStrictEqual([
      [ruler.xOf(300), -3.5],
      [ruler.xOf(300), -6],
      [ruler.xOf(340), -3.5],
      null,
    ]);
  });

  it('spreads 12 players with the same number around it, without hiding a name', () => {
    const spots = standOn(
      layRuler([7]),
      Array.from({ length: 12 }, () => 7),
    );

    const [left, midLeft, midRight, right] = [-3.3, -1.1, 1.1, 3.3].map(x => expect.closeTo(x));

    expect(spots).toStrictEqual(
      [left, midLeft, midRight, right].flatMap(x => [
        [x, -3.5],
        [x, -6],
        [x, -8.5],
      ]),
    );
  });
});
