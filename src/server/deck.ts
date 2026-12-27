import { randomInt } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';

import * as z from 'zod';

import type { Question } from '@/features/game/engine/question';
import type { Settings } from '@/features/game/lib/options/settings';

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
 * Draws the questions of each game among those that its settings leave, or all of these when there
 * are fewer than asked. Those never played come first, then those played the longest ago. The texts
 * of the played ones, oldest first, stay in `file` for the next start of the server: without it, or
 * when it fails, only in memory.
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

  const matching = ({ off }: Settings) => {
    const isOff = new Set<string>(off);

    return questions.filter(({ theme, type }) => !isOff.has(theme) && !isOff.has(type));
  };

  const draw = (count: number, settings: Settings) => {
    const lastPlayed = ({ text }: Question) => played.indexOf(text);
    const matches = matching(settings);
    const unplayed = matches.filter(question => lastPlayed(question) === -1);
    const fresh = mixThemes(unplayed).slice(0, count);

    const oldest = matches
      .filter(question => !unplayed.includes(question))
      .toSorted((a, b) => lastPlayed(a) - lastPlayed(b))
      .slice(0, count - fresh.length);

    const drawn = [...fresh, ...mixThemes(oldest)];
    const texts = drawn.map(({ text }) => text);

    played = [...played.filter(text => !texts.includes(text)), ...texts];

    save(played);

    return drawn;
  };

  return { draw, count: (settings: Settings) => matching(settings).length };
}

export type Deck = ReturnType<typeof openDeck>;
