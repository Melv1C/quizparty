import { describe, expect, it } from 'vite-plus/test';

import { LEVELS } from '@/features/game/lib/options/difficulty';
import { DEFAULT_SETTINGS } from '@/features/game/lib/options/settings';

import { openDeck, type DeckQuestion } from './deck';

const questionsOf = (kind: 'Choix' | 'Bluff', count: number) =>
  Array.from(
    { length: count },
    (_, i) =>
      ({
        type: 'choice',
        text: `${kind} ${i + 1}`,
        choices: ['A', 'B', 'C', 'D'],
        rightAnswer: 0,
        ...(kind === 'Bluff' && { otherWordings: [] }),
        theme: 'Insolite',
        difficulty: LEVELS[i % 3] ?? 'medium',
        explanation: '',
      }) satisfies DeckQuestion,
  );

const start = (others: number, bluffs: number) => {
  const { draw, count } = openDeck({
    file: undefined,
    questions: [...questionsOf('Choix', others), ...questionsOf('Bluff', bluffs)],
  });

  const settings = { ...DEFAULT_SETTINGS, off: [] };

  return {
    count: count(settings.off),
    draw: (length: number) => draw(length, { ...settings, difficulty: 'easy' }),
  };
};

const bluffsOf = (game: DeckQuestion[]) => game.filter(({ type }) => type === 'bluff');

describe('the bluffs of a game', () => {
  it.each([10, 15, 25])('are one in every 5 questions of %i, even the last one', length => {
    const { draw } = start(75, 9);
    const games = Array.from({ length: 200 }, () => draw(length));

    for (const game of games) {
      for (let first = 0; first < length; first += 5) {
        expect(bluffsOf(game.slice(first, first + 5))).toHaveLength(1);
      }
    }

    expect(new Set(games.map(game => game.at(-1)?.type))).toStrictEqual(
      new Set(['choice', 'bluff']),
    );
  });

  it.each([
    { others: 75, bluffs: 1, drawn: 1 },
    { others: 4, bluffs: 9, drawn: 6 },
    { others: 0, bluffs: 10, drawn: 10 },
  ])(
    'are $drawn of 10 with $others other questions and $bluffs bluffs',
    ({ others, bluffs, drawn }) => {
      const { draw, count } = start(others, bluffs);
      const game = draw(10);

      expect(count).toBe(others + bluffs);
      expect(new Set(game).size).toBe(10);
      expect(bluffsOf(game)).toHaveLength(drawn);
    },
  );

  it('come back once all were played, those played the longest ago first', () => {
    const { draw } = start(75, 6);

    const drawn = Array.from({ length: 5 }, () =>
      bluffsOf(draw(10)).map(({ text }) => text),
    ).flat();

    expect(new Set(drawn.slice(0, 6)).size).toBe(6);
    expect(new Set(drawn.slice(6, 8))).toStrictEqual(new Set(drawn.slice(0, 2)));
    expect(new Set(drawn.slice(8))).toStrictEqual(new Set(drawn.slice(2, 4)));
  });

  it('leave the difficulty to the other questions', () => {
    const levels = start(75, 9)
      .draw(10)
      .filter(({ type }) => type !== 'bluff')
      .map(({ difficulty }) => difficulty);

    expect(levels).toHaveLength(8);
    expect(levels.filter(level => level === 'easy')).toHaveLength(5);
  });
});
