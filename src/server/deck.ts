import { randomInt } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';

import * as z from 'zod';

import type { Question } from '@/features/game/engine/question';

import { QUESTIONS } from './questions';

const playedSchema = z.array(z.string());

const shuffle = (questions: Question[]) =>
  questions
    .map(question => ({ question, order: randomInt(2 ** 32) }))
    .toSorted((a, b) => a.order - b.order)
    .map(({ question }) => question);

const mixThemes = (questions: Question[]) => {
  const shuffled = shuffle(questions);

  const turnOf = ({ theme }: Question, index: number) =>
    shuffled.slice(0, index).filter(other => other.theme === theme).length;

  return shuffled
    .map((question, index) => ({ question, turn: turnOf(question, index) }))
    .toSorted((a, b) => a.turn - b.turn)
    .map(({ question }) => question);
};

/**
 * Draws the questions of each game, or all of them when there are fewer than asked. None comes back
 * before every one was played, then the last half played still waits. The texts of the played ones,
 * oldest first, stay in `file` for the next start of the server: without it, or when it fails, only
 * in memory.
 */
export function openDeck({
  file,
  questions = QUESTIONS,
  log = console.warn,
}: {
  file: string | undefined;
  questions?: Question[];
  log?: (line: string) => void;
}) {
  const read = () => {
    try {
      // oxlint-disable-next-line node/no-sync -- once, before the first game
      return file ? playedSchema.parse(JSON.parse(readFileSync(file, 'utf8'))) : [];
    } catch (error) {
      log(`Played questions not read: ${String(error)}`);

      return [];
    }
  };

  const save = (texts: string[]) => {
    try {
      if (file) {
        // oxlint-disable-next-line node/no-sync -- a few kilobytes for each game, saved in order
        writeFileSync(file, JSON.stringify(texts));
      }
    } catch (error) {
      log(`Played questions not saved: ${String(error)}`);
    }
  };

  let played = read();

  return (count: number) => {
    const isPlayed = ({ text }: Question) => played.includes(text);
    const unplayed = questions.filter(question => !isPlayed(question));

    if (unplayed.length < count) {
      played = played.slice(-Math.floor(questions.length / 2));
    }

    const returned = questions.filter(
      question => !isPlayed(question) && !unplayed.includes(question),
    );

    const drawn = [...mixThemes(unplayed), ...mixThemes(returned)].slice(0, count);

    played = [...played, ...drawn.map(({ text }) => text)];

    save(played);

    return drawn;
  };
}
