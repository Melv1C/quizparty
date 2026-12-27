import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

import { describe, expect, it } from 'vite-plus/test';

import type { Question } from '@/features/game/engine/question';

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

const newFile = () => {
  const directory = mkdtempSync(path.join(tmpdir(), 'deck-'));

  return path.join(directory, 'played.json');
};

const start = (file?: string, questions = ALL) => {
  const logs: string[] = [];

  const draw = openDeck({
    file,
    questions,
    log: line => {
      logs.push(line);
    },
  });

  return { logs, draw: (count: number) => draw(count).map(({ text }) => text) };
};

describe(openDeck, () => {
  it('brings no question back before every one was played', () => {
    const { draw } = start();

    expect(new Set([...draw(5), ...draw(5), ...draw(5).slice(0, 2)]).size).toBe(12);
  });

  it('keeps the last half aside when every question was played', () => {
    const { draw } = start();
    const played = [...draw(4), ...draw(4), ...draw(4)];

    expect(new Set([...draw(3), ...draw(3)])).toStrictEqual(new Set(played.slice(0, 6)));
  });

  it('mixes the themes', () => {
    const draw = openDeck({ file: undefined, questions: ALL });

    expect(new Set(draw(4).map(({ theme }) => theme)).size).toBe(4);
  });

  it('draws every question when there are fewer than asked', () => {
    expect(new Set(start().draw(25)).size).toBe(12);
  });

  it('remembers the played questions after a restart', () => {
    const file = newFile();

    const played = [...start(file).draw(5), ...start(file).draw(5), ...start(file).draw(2)];

    expect(new Set(played).size).toBe(12);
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
