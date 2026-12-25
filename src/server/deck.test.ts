import { describe, expect, it } from 'vite-plus/test';

import type { Question } from '@/features/game/engine/question';

import { drawQuestions } from './deck';

const THEMES = ['Animaux', 'Géographie', 'Musique', 'Sciences'];

const ALL: Question[] = Array.from({ length: 12 }, (_, i) => ({
  type: 'choice',
  text: `Question ${i + 1}`,
  choices: ['A', 'B', 'C', 'D'],
  rightAnswer: 0,
  theme: THEMES[Math.floor(i / 3)] ?? '',
  funFact: '',
}));

describe(drawQuestions, () => {
  it('brings no question back before every one was used', () => {
    const first = drawQuestions([], ALL, 5);
    const second = drawQuestions(first.deck, ALL, 5);
    const third = drawQuestions(second.deck, ALL, 5);

    expect(new Set([...first.drawn, ...second.drawn, ...third.drawn.slice(0, 2)]).size).toBe(12);
    expect(new Set(third.drawn).size).toBe(5);
  });

  it('mixes the themes', () => {
    const { drawn } = drawQuestions([], ALL, 4);

    expect(new Set(drawn.map(({ theme }) => theme)).size).toBe(4);
  });

  it('draws every question when there are fewer than asked', () => {
    expect(new Set(drawQuestions([], ALL, 25).drawn)).toStrictEqual(new Set(ALL));
  });
});
