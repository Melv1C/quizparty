import * as z from 'zod';

import { DIFFICULTIES } from '@/features/game/lib/options/difficulty';
import { PACES } from '@/features/game/lib/options/pace';
import { optionSchema } from '@/features/game/lib/options/themes-and-types';

/** What the captain sets for the next game, besides its length and its world. */
export const settingsSchema = z.object({
  pace: z.enum(PACES),
  difficulty: z.enum(DIFFICULTIES),
  off: z.array(optionSchema),
});

/** What the captain changes at once: the other settings, themes and types stay as they are. */
export const settingsChangeSchema = settingsSchema
  .omit({ off: true })
  .extend({ turnOn: z.array(optionSchema), turnOff: z.array(optionSchema) })
  .partial();

export type Settings = z.infer<typeof settingsSchema>;

export type SettingsChange = z.infer<typeof settingsChangeSchema>;

export const DEFAULT_SETTINGS: Settings = { pace: 'normal', difficulty: 'mixed', off: ['bluff'] };
