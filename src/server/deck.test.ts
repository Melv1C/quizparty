import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

import { describe, expect, it } from 'vite-plus/test';

import { LEVELS, type Level } from '@/features/game/lib/options/difficulty';
import { DEFAULT_SETTINGS } from '@/features/game/lib/options/settings';
import type { Option } from '@/features/game/lib/options/themes-and-types';

import { openDeck, type DeckQuestion } from './deck';

const THEMES = ['Animaux', 'Géographie', 'Musique', 'Sciences'];

const ALL: DeckQuestion[] = Array.from({ length: 12 }, (_, i) => ({
  type: 'choice',
  text: `Question ${i + 1}`,
  choices: ['A', 'B', 'C', 'D'],
  rightAnswer: 0,
  theme: THEMES[Math.floor(i / 3)] ?? '',
  difficulty: 'medium',
  explanation: '',
}));

const textsOn = (theme: string) =>
  Array.from(
    { length: 2 },
    (_, i) =>
      ({
        type: 'text',
        text: `${theme} ${i + 1}`,
        rightAnswer: 'Oui',
        variants: [],
        theme,
        difficulty: 'medium',
        explanation: '',
      }) satisfies DeckQuestion,
  );

const MIXED: DeckQuestion[] = [
  {
    type: 'choice',
    text: 'Choix 1',
    choices: ['Vrai', 'Faux'],
    rightAnswer: 0,
    theme: 'Sport',
    difficulty: 'medium',
    explanation: '',
  },
  {
    type: 'number',
    text: 'Nombre 1',
    rightAnswer: 1,
    margin: 1,
    theme: 'Sport',
    difficulty: 'medium',
    explanation: '',
  },
  ...textsOn('Sport'),
  ...textsOn('Musique'),
];

const leveled = (counts: Record<Level, number>) =>
  LEVELS.flatMap(difficulty =>
    Array.from(
      { length: counts[difficulty] },
      (_, i) =>
        ({
          type: 'choice',
          text: `${difficulty} ${i + 1}`,
          choices: ['Vrai', 'Faux'],
          rightAnswer: 0,
          theme: THEMES[i % THEMES.length] ?? '',
          difficulty,
          explanation: '',
        }) satisfies DeckQuestion,
    ),
  );

const newFile = () => {
  const directory = mkdtempSync(path.join(tmpdir(), 'deck-'));

  return path.join(directory, 'played.json');
};

const start = (file?: string, questions = ALL) => {
  const logs: string[] = [];

  const { draw, count } = openDeck({
    file,
    questions,
    log: line => {
      logs.push(line);
    },
  });

  return {
    logs,
    draw: (length: number, off: Option[] = []) =>
      draw(length, { ...DEFAULT_SETTINGS, off }).map(({ text }) => text),
    count,
  };
};

describe(openDeck, () => {
  it('brings no question back before every one was played', () => {
    const { draw } = start();

    expect(new Set([...draw(5), ...draw(5), ...draw(5).slice(0, 2)]).size).toBe(12);
  });

  it('brings back the questions played the longest ago once every one was played', () => {
    const { draw } = start();
    const played = [...draw(5), ...draw(7)];

    expect(new Set(draw(3))).toStrictEqual(new Set(played.slice(0, 3)));
    expect(new Set(draw(9))).toStrictEqual(new Set(played.slice(3)));
    expect(new Set(draw(3))).toStrictEqual(new Set(played.slice(0, 3)));
  });

  it('draws a game that does not count at random, and leaves the others as they were', () => {
    const { draw } = openDeck({ file: undefined, questions: ALL });

    const drawTexts = (count: number, isCounted?: boolean) =>
      draw(count, DEFAULT_SETTINGS, isCounted).map(({ text }) => text);

    const oldest = drawTexts(3);

    drawTexts(9);

    const uncounted = Array.from({ length: 20 }, () => drawTexts(3, false)).flat();

    expect(new Set(uncounted).size).toBeGreaterThan(3);
    expect(new Set(drawTexts(3))).toStrictEqual(new Set(oldest));
  });

  it('only draws the themes and the types that are on', () => {
    const { draw, count } = start(undefined, MIXED);
    const off: Option[] = ['Musique', 'number'];

    expect(count(off)).toBe(3);
    expect(new Set(draw(10, off))).toStrictEqual(new Set(['Choix 1', 'Sport 1', 'Sport 2']));
    expect(count([])).toBe(6);
  });

  it('completes the new questions of the settings with the ones they played the longest ago', () => {
    const { draw } = start();
    const off: Option[] = ['Musique', 'Sciences'];
    const [first, second] = [draw(2, off), draw(2, off)];

    draw(3, ['Animaux', 'Géographie']);

    const third = draw(4, off);

    expect(new Set([...first, ...second, ...third.slice(0, 2)]).size).toBe(6);
    expect(new Set(third.slice(2))).toStrictEqual(new Set(first));
  });

  it('mixes the themes', () => {
    const { draw } = openDeck({ file: undefined, questions: ALL });

    expect(new Set(draw(4, DEFAULT_SETTINGS).map(({ theme }) => theme)).size).toBe(4);
  });

  it('draws every question when there are fewer than asked', () => {
    expect(new Set(start().draw(25)).size).toBe(12);
  });

  it('remembers the played questions after a restart', () => {
    const file = newFile();

    const played = [...start(file).draw(5), ...start(file).draw(5), ...start(file).draw(2)];

    expect(new Set(played).size).toBe(12);
  });

  it('remembers a question that came back once, as just played', () => {
    const file = newFile();

    start(file).draw(12);

    const back = start(file).draw(5);

    expect(new Set([...back, ...start(file).draw(7)]).size).toBe(12);
  });

  it('takes a reworded question for a new one', () => {
    const file = newFile();

    start(file).draw(12);

    const [first, ...others] = ALL;

    const { draw } = start(file, [{ ...first, text: 'Reworded' }, ...others]);

    expect(draw(1)).toStrictEqual(['Reworded']);
  });

  it('goes on in memory with a file that it can neither read nor write', () => {
    const { draw, logs } = start(tmpdir());

    expect(new Set([...draw(6), ...draw(6)]).size).toBe(12);
    expect(logs).toHaveLength(3);
  });

  it('starts again from an unreadable list', () => {
    const file = newFile();

    writeFileSync(file, '{"played":');

    const { draw, logs } = start(file);

    expect(draw(5)).toHaveLength(5);
    expect(logs).toHaveLength(1);
    expect(start(file).logs).toStrictEqual([]);
  });

  it.each([
    { length: 10, share: 7, others: [1, 2] },
    { length: 15, share: 10, others: [2, 3] },
    { length: 25, share: 17, others: [4, 4] },
  ])('gives $share questions of $length to the level', ({ length, share, others }) => {
    for (const difficulty of LEVELS) {
      const { draw } = openDeck({
        file: undefined,
        questions: leveled({ easy: 20, medium: 20, hard: 20 }),
      });

      const drawn = draw(length, { ...DEFAULT_SETTINGS, difficulty }).map(
        question => question.difficulty,
      );

      const countOf = (level: Level) => drawn.filter(other => other === level).length;

      expect(countOf(difficulty)).toBe(share);

      expect(
        LEVELS.filter(level => level !== difficulty)
          .map(level => countOf(level))
          .toSorted((a, b) => a - b),
      ).toStrictEqual(others);

      expect(
        drawn.slice(1).filter((level, i) => ![level, drawn[i]].includes(difficulty)),
      ).toStrictEqual([]);
    }
  });

  it.each([
    { difficulty: 'easy', first: 4 },
    { difficulty: 'hard', first: 7 },
  ] as const)(
    'completes the new $difficulty questions with new ones of the other levels before any repeat',
    ({ difficulty, first }) => {
      const { draw } = openDeck({
        file: undefined,
        questions: leveled({ easy: 4, medium: 4, hard: 22 }),
      });

      const games = [1, 2, 3].map(() => draw(10, { ...DEFAULT_SETTINGS, difficulty }));

      expect(new Set(games.flat().map(({ text }) => text)).size).toBe(30);

      expect(games[0]?.filter(question => question.difficulty === difficulty)).toHaveLength(first);
    },
  );
});
