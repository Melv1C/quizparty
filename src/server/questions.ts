import type { Theme } from '@/features/game/lib/options/themes-and-types';

import { ANIMALS } from './questions/animals';
import { ART } from './questions/art';
import { BELGIUM } from './questions/belgium';
import { BOOKS } from './questions/books';
import { CINEMA } from './questions/cinema';
import { FOOD } from './questions/food';
import { GEOGRAPHY } from './questions/geography';
import { HISTORY } from './questions/history';
import { MUSIC } from './questions/music';
import { MYTHS } from './questions/myths';
import { NEWS } from './questions/news';
import { ODDITIES } from './questions/oddities';
import { POP_CULTURE } from './questions/pop-culture';
import { SCIENCE } from './questions/science';
import { SPORT } from './questions/sport';
import { TELEVISION } from './questions/television';
import type { ThemeQuestion } from './questions/theme-question';
import { WORDS } from './questions/words';

const BY_THEME: Record<Theme, ThemeQuestion[]> = {
  Animaux: ANIMALS,
  Géographie: GEOGRAPHY,
  Sciences: SCIENCE,
  Histoire: HISTORY,
  Musique: MUSIC,
  Sport: SPORT,
  Cuisine: FOOD,
  Cinéma: CINEMA,
  'Livres et BD': BOOKS,
  Belgique: BELGIUM,
  'Séries et télé': TELEVISION,
  'Mythes et légendes': MYTHS,
  'Art et monuments': ART,
  Insolite: ODDITIES,
  'Culture pop': POP_CULTURE,
  'Mots et expressions': WORDS,
  Actualité: NEWS,
};

const withTheme = (theme: string, question: ThemeQuestion) => ({ ...question, theme });

/** The questions of the games. The answers must never reach a browser before the reveal. */
export const QUESTIONS = Object.entries(BY_THEME).flatMap(([theme, questions]) =>
  questions.map(question => withTheme(theme, question)),
);
