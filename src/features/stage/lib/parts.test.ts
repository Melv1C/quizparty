import { describe, expect, it } from 'vite-plus/test';

import type { RoundView, TvPlayer } from '@/features/game/lib/round-view';

import { focusOf, playOnPlatforms } from './parts';

const roundWith = (choices: string[], rightAnswer: number) =>
  ({
    type: 'choice' as const,
    step: 'reveal' as const,
    text: 'Question',
    choices,
    rightAnswer,
    timeLeft: 0,
    isPaused: false,
    funFact: null,
    position: 1,
    total: 10,
    isLast: false,
  }) satisfies RoundView;

const playerOn = (answer: number) =>
  ({
    name: 'Léa',
    look: { colour: 'red', hat: 'crown', face: 'happy' },
    points: 0,
    isConnected: true,
    isWaiting: false,
    hasAnswered: true,
    answer,
    gain: 0,
    place: 1,
    placeBefore: 1,
    move: 0,
  }) satisfies TvPlayer;

const FIRST_IN_ROW = -1.95;

describe('the platforms of the choices', () => {
  it.each([
    { choices: ['Vrai', 'Faux'], places: [-3.3, 3.3] },
    { choices: ['A', 'B', 'C'], places: [-6.6, 0, 6.6] },
    { choices: ['A', 'B', 'C', 'D'], places: [-9.9, -3.3, 3.3, 9.9] },
  ])('stand in the middle of the stage: $choices', ({ choices, places }) => {
    for (const [choice, x] of places.entries()) {
      const round = roundWith(choices, choice);
      const { target } = playOnPlatforms([playerOn(choice)], round)(0);

      expect(focusOf([], round)).toBeCloseTo(x);
      expect(target?.[0]).toBeCloseTo(x + FIRST_IN_ROW);
    }
  });
});
