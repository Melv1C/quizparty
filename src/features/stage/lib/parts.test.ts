import { describe, expect, it } from 'vite-plus/test';

import { choiceRound, playerWith } from '@/features/game/lib/test-round';

import { playOnRuler } from './fall/play-on-ruler';
import { PLATFORM, platformX } from './layout';
import type { Part } from './motion';
import { focusOf, playOnBlocks, playOnPlatforms } from './parts';

const FIRST_IN_ROW = -1.95;

describe('the platforms of the choices', () => {
  it.each([
    { choices: ['Vrai', 'Faux'], places: [-3.3, 3.3] },
    { choices: ['A', 'B', 'C'], places: [-6.6, 0, 6.6] },
    { choices: ['A', 'B', 'C', 'D'], places: [-9.9, -3.3, 3.3, 9.9] },
  ])('stand in the middle of the stage: $choices', ({ choices, places }) => {
    for (const [choice, x] of places.entries()) {
      const round = choiceRound(choices, choice);
      const { target } = playOnPlatforms([playerWith(choice)], round)(0);

      expect(focusOf([], round)).toBeCloseTo(x);
      expect(target?.[0]).toBeCloseTo(x + FIRST_IN_ROW);
    }
  });
});

describe('those who chose the same answer', () => {
  it('stand from the fastest, at the front left, to the slowest, at the back', () => {
    const players = [2, 0, 4, 1].map(faster => playerWith(0, 0, faster));
    const partOf = playOnPlatforms(players, choiceRound(['Vrai', 'Faux'], 0));
    const [front, back] = [-3.5, -5.95];

    expect(players.map((_, index) => partOf(index).target)).toStrictEqual([
      [expect.closeTo(-1.35), front],
      [expect.closeTo(-5.25), front],
      [expect.closeTo(-5.25), back],
      [expect.closeTo(-3.3), front],
    ]);
  });
});

describe('those who did not answer', () => {
  it.each([
    { choices: ['Vrai', 'Faux'], rightAnswer: 0, wrong: 1 },
    { choices: ['A', 'B', 'C', 'D'], rightAnswer: 2, wrong: 0 },
  ])('come back up where a wrong platform stood: $choices', ({ choices, rightAnswer, wrong }) => {
    const players = [...Array.from({ length: 11 }, () => playerWith(null)), playerWith(wrong)];
    const partOf = playOnPlatforms(players, choiceRound(choices, rightAnswer));

    const spots = players.flatMap((_, index) => {
      const { target, afloat = target }: Partial<Part> = partOf(index);

      return [afloat].filter(spot => spot !== undefined);
    });

    const platforms = spots.map(([x]) =>
      choices.findIndex(
        (_, choice) => Math.abs(x - platformX(choice, choices.length)) < PLATFORM.size[0] / 2,
      ),
    );

    expect(new Set(spots.map(String)).size).toBe(players.length);
    expect(platforms).not.toContain(rightAnswer);
    expect(platforms).not.toContain(-1);
  });

  it('come back up side by side in front of the ruler', () => {
    const { partOf } = playOnRuler(
      [null, 12, null].map(answer => playerWith(answer)),
      12,
    );

    expect([0, 2].map(index => partOf(index).afloat)).toStrictEqual([
      [-1.1, 0],
      [1.1, 0],
    ]);
  });
});

describe('the blocks of a free-text question', () => {
  it('hide nobody who fell: all come back up at the front, each in their own place', () => {
    const players = Array.from({ length: 12 }, () => playerWith('non'));
    const partOf = playOnBlocks(players, 'Question');
    const spots = players.map((_, index) => partOf(index).afloat);
    const front = partOf(0).target;

    expect(new Set(spots.map(String)).size).toBe(players.length);
    expect(Math.min(...spots.map(([, z]) => z))).toBe(front[1]);
  });
});
