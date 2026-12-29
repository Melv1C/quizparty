import { readFileSync, writeFileSync } from 'node:fs';

import * as z from 'zod';

import type { Question } from '@/features/game/engine/question';
import type { Difficulty, Level } from '@/features/game/lib/options/difficulty';
import type { Settings } from '@/features/game/lib/options/settings';

import { QUESTIONS } from './questions';
import { shuffle } from './shuffle';

/** A question with its level, which the engine and the screens never need. */
export type DeckQuestion = Question & { difficulty: Level };

const playedSchema = z.array(z.string());

const LEVEL_SHARE = 0.7;

const asBluff = (question: DeckQuestion) => {
  if (question.type !== 'choice' || question.otherWordings === undefined) {
    return question;
  }

  const { otherWordings } = question;

  return { ...question, type: 'bluff', otherWordings } satisfies DeckQuestion;
};

const takeTurns = (
  questions: DeckQuestion[],
  key: 'theme' | 'difficulty',
  before: DeckQuestion[] = [],
) => {
  const all = [...before, ...questions];

  const turnOf = (question: DeckQuestion, index: number) =>
    all.slice(0, before.length + index).filter(other => other[key] === question[key]).length;

  return questions
    .map((question, index) => ({ question, turn: turnOf(question, index) }))
    .toSorted((a, b) => a.turn - b.turn)
    .map(({ question }) => question);
};

const mixThemes = (questions: DeckQuestion[], before?: DeckQuestion[]) =>
  takeTurns(shuffle(questions), 'theme', before);

const spread = (...groups: DeckQuestion[][]) =>
  groups
    .flatMap(group =>
      group.map((question, index) => ({ question, place: (index + 0.5) / group.length })),
    )
    .toSorted((a, b) => a.place - b.place)
    .map(({ question }) => question);

const drawFresh = (unplayed: DeckQuestion[], count: number, difficulty: Difficulty) => {
  if (difficulty === 'mixed') {
    return mixThemes(unplayed).slice(0, count);
  }

  const ofLevel = unplayed.filter(question => question.difficulty === difficulty);
  const ofOthers = unplayed.filter(question => question.difficulty !== difficulty);
  const share = Math.max(Math.floor(count * LEVEL_SHARE), count - ofOthers.length);
  const level = mixThemes(ofLevel).slice(0, share);
  const others = takeTurns(mixThemes(ofOthers, level), 'difficulty').slice(0, count - level.length);

  return spread(level, others);
};

/**
 * Draws the questions of each game among those that its settings leave, or all of these when there
 * are fewer than asked. Those never played come first, mostly of the picked level, then those played
 * the longest ago, whatever their level. The texts of the played ones, oldest first, stay in `file`
 * for the next start of the server: without it, or when it fails, only in memory.
 */
export function openDeck({
  file,
  questions = QUESTIONS,
  log = console.warn,
}: {
  file: string | undefined;
  questions?: DeckQuestion[];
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

    const asked = isOff.has('bluff') ? questions : questions.map(question => asBluff(question));

    return asked.filter(({ theme, type }) => !isOff.has(theme) && !isOff.has(type));
  };

  const draw = (count: number, settings: Settings) => {
    const lastPlayed = ({ text }: DeckQuestion) => played.indexOf(text);
    const matches = matching(settings);
    const unplayed = matches.filter(question => lastPlayed(question) === -1);
    const fresh = drawFresh(unplayed, count, settings.difficulty);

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
