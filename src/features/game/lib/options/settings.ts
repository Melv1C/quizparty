import * as z from 'zod';

import { DIFFICULTIES } from './difficulty';
import { optionSchema } from './themes-and-types';

/** How long the players have to answer, from the shortest time to the longest. */
export const PACES = ['fast', 'normal', 'relaxed'] as const;

/** What the captain sets for the next game, besides its length and its world. */
export const settingsSchema = z.object({
  pace: z.enum(PACES),
  difficulty: z.enum(DIFFICULTIES),
  off: z.array(optionSchema),
});

export type Pace = (typeof PACES)[number];

export type Settings = z.infer<typeof settingsSchema>;

export const DEFAULT_SETTINGS: Settings = { pace: 'normal', difficulty: 'mixed', off: [] };
