/** How hard a question is, from the easiest to the hardest. */
export const LEVELS = ['easy', 'medium', 'hard'] as const;

/** The level that most questions of a game have, or none in particular. */
export const DIFFICULTIES = ['mixed', ...LEVELS] as const;

export type Level = (typeof LEVELS)[number];

export type Difficulty = (typeof DIFFICULTIES)[number];
