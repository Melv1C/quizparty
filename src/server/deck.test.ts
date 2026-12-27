import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

import { describe, expect, it } from 'vite-plus/test';

import type { Question } from '@/features/game/engine/question';
import { DEFAULT_SETTINGS } from '@/features/game/lib/options/settings';
import type { Option } from '@/features/game/lib/options/themes-and-types';

import { openDeck } from './deck';

const THEMES = ['Animaux', 'Géographie', 'Musique', 'Sciences'];

const ALL: Question[] = Array.from({ length: 12 }, (_, i) => ({
  type: 'choice',
  text: `Question ${i + 1}`,
  choices: ['A', 'B', 'C', 'D'],
  rightAnswer: 0,
  theme: THEMES[Math.floor(i / 3)] ?? '',
  funFact: '',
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
        funFact: '',
      }) satisfies Question,
  );

const MIXED: Question[] = [
  {
    type: 'choice',
    text: 'Choix 1',
    choices: ['Vrai', 'Faux'],
    rightAnswer: 0,
    theme: 'Sport',
    funFact: '',
  },
  { type: 'number', text: 'Nombre 1', rightAnswer: 1, margin: 1, theme: 'Sport', funFact: '' },
  ...textsOn('Sport'),
  ...textsOn('Musique'),
];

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
    count: (off: Option[]) => count({ ...DEFAULT_SETTINGS, off }),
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
});
