/** The worlds that a game can take place in. */
export const WORLDS = ['toy-box', 'volcano', 'jungle', 'snack', 'ice', 'pirates', 'space'] as const;

export type World = (typeof WORLDS)[number];

/** What the captain can pick: a world, or a surprise that the start of the game reveals. */
export const WORLD_CHOICES = ['surprise', ...WORLDS] as const;

export type WorldChoice = (typeof WORLD_CHOICES)[number];
