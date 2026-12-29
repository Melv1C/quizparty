import * as z from 'zod';

/** The themes of the questions: each question has one main theme. */
export const THEMES = [
  'Animaux',
  'Géographie',
  'Sciences',
  'Histoire',
  'Musique',
  'Sport',
  'Cuisine',
  'Cinéma',
  'Livres et BD',
  'Belgique',
  'Séries et télé',
  'Mythes et légendes',
  'Art et monuments',
  'Insolite',
  'Culture pop',
  'Mots et expressions',
  'Actualité',
] as const;

/** The types of question. */
export const TYPES = ['choice', 'number', 'text', 'bluff'] as const;

/** What the captain can turn off: a game only asks questions whose main theme and type are on. */
export const OPTIONS = [...THEMES, ...TYPES] as const;

export const optionSchema = z.enum(OPTIONS);

export type Theme = (typeof THEMES)[number];

export type Option = z.infer<typeof optionSchema>;
