import type { Question } from '@/features/game/engine/question';

type Difficulty = 'easy' | 'medium' | 'hard';

export type Theme =
  | 'Animaux'
  | 'Géographie'
  | 'Sciences'
  | 'Histoire'
  | 'Musique'
  | 'Sport'
  | 'Cuisine'
  | 'Cinéma'
  | 'Livres et BD'
  | 'Belgique'
  | 'Séries et télé'
  | 'Mythes et légendes'
  | 'Art et monuments'
  | 'Insolite'
  | 'Culture pop'
  | 'Mots et expressions'
  | 'Actualité';

interface NearMisses {
  /** Wrong answers that a player could believe in, which the typo rule must refuse */
  nearMisses: [string, ...string[]];
}

type WithoutTheme<Q> = Q extends { type: 'text' }
  ? Omit<Q, 'theme'> & NearMisses
  : Omit<Q, 'theme'>;

/** A question in the file of its theme. */
export type ThemeQuestion = WithoutTheme<Question> & {
  /** What it is also about, besides the theme of its file */
  otherThemes?: Theme[];
  difficulty: Difficulty;
};
