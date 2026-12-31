import { readFileSync, writeFileSync } from 'node:fs';

import * as z from 'zod';

import type { Question } from '@/features/game/engine/question';
import type { Difficulty, Level } from '@/features/game/lib/options/difficulty';
import type { Settings } from '@/features/game/lib/options/settings';
import type { Option } from '@/features/game/lib/options/themes-and-types';

import { drawBelow, shuffle } from './draw';
import { QUESTIONS } from './questions';

/** A question with its level, which the engine and the screens never need. */
export type DeckQuestion = Question & { difficulty: Level };

const playedSchema = z.array(z.string());

/** The games of an address whose questions count as played. */
export const COUNTED_GAMES = { max: 10, period: 24 * 60 * 60 * 1000 };

const LEVEL_SHARE = 0.7;

const QUESTIONS_PER_BLUFF = 5;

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
  takeTurns(shuffle(questions, 'questions'), 'theme', before);

const place = (questions: DeckQuestion[], within: () => number = () => 0.5) =>
  questions.map((question, index) => ({ question, at: (index + within()) / questions.length }));

const anywhere = () => drawBelow(2 ** 32, 'questions') / 2 ** 32;

const spread = (...groups: ReturnType<typeof place>[]) =>
  groups
    .flat()
    .toSorted((a, b) => a.at - b.at)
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

  return spread(place(level), place(others));
};

const drawAmong = (
  questions: DeckQuestion[],
  played: string[],
  { count, difficulty }: { count: number; difficulty: Difficulty },
) => {
  const lastPlayed = ({ text }: DeckQuestion) => played.indexOf(text);
  const unplayed = questions.filter(question => lastPlayed(question) === -1);
  const fresh = drawFresh(unplayed, count, difficulty);

  const oldest = questions
    .filter(question => !unplayed.includes(question))
    .toSorted((a, b) => lastPlayed(a) - lastPlayed(b))
    .slice(0, count - fresh.length);

  return [...fresh, ...mixThemes(oldest)];
};

const matching = (questions: DeckQuestion[], off: Option[]) => {
  const isOff = new Set<string>(off);

  const asked = isOff.has('bluff') ? questions : questions.map(question => asBluff(question));

  return asked.filter(({ theme, type }) => !isOff.has(theme) && !isOff.has(type));
};

/**
 * Draws the questions of each game among those that its settings leave, or all of these when there
 * are fewer than asked. A few are bluffs, at random places, unless the settings leave too few of
 * them or of the others. Among the bluffs and among the others, those never played come first, then
 * those played the longest ago. Only the new ones of the others are mostly of the picked level.
 * The texts of the played ones, oldest first, stay in `file` for the next start of the server:
 * without it, or when it fails, only in memory. A game that is not `isCounted` ignores them, and leaves them as they are.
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

  const draw = (count: number, settings: Settings, isCounted = true) => {
    const order = isCounted ? played : [];
    const matches = matching(questions, settings.off);
    const ofBluff = matches.filter(({ type }) => type === 'bluff');
    const ofOthers = matches.filter(({ type }) => type !== 'bluff');
    const share = Math.max(Math.floor(count / QUESTIONS_PER_BLUFF), count - ofOthers.length);
    const bluffs = drawAmong(ofBluff, order, { count: share, difficulty: 'mixed' });

    const others = drawAmong(ofOthers, order, {
      count: count - bluffs.length,
      difficulty: settings.difficulty,
    });

    const drawn = spread(place(bluffs, anywhere), place(others));

    if (isCounted) {
      const texts = drawn.map(({ text }) => text);

      played = [...played.filter(text => !texts.includes(text)), ...texts];

      save(played);
    }

    return drawn;
  };

  return { draw, count: (off: Option[]) => matching(questions, off).length };
}

export type Deck = ReturnType<typeof openDeck>;
