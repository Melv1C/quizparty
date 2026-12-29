import type { BluffQuestion, Question } from '@/features/game/engine/question';
import type { Level } from '@/features/game/lib/options/difficulty';
import type { Theme } from '@/features/game/lib/options/themes-and-types';

interface NearMisses {
  /** Wrong answers that a player could believe in, which the typo rule must refuse */
  nearMisses: [string, ...string[]];
}

type WithoutTheme<Q> = Q extends { type: 'text' }
  ? Omit<Q, 'theme'> & NearMisses
  : Omit<Q, 'theme'>;

/** A question in the file of its theme. */
export type ThemeQuestion = WithoutTheme<Exclude<Question, BluffQuestion>> & {
  /** What it is also about, besides the theme of its file */
  otherThemes?: Theme[];
  difficulty: Level;
};
