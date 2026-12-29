import * as z from 'zod';

import { LENGTHS } from '@/features/game/lib/limits';
import { settingsSchema } from '@/features/game/lib/options/settings';

/** What only the captain knows and can do. */
export const captainSchema = z.object({
  canStart: z.boolean(),
  /** For the next game */
  settings: settingsSchema,
  /** The ones that the settings can fill */
  lengths: z.array(z.literal(LENGTHS)),
  /** The free-text answers that they can still accept */
  refusedAnswers: z.array(z.string()),
  /** The names of those they can remove */
  kickable: z.array(z.string()),
});

export type CaptainView = z.infer<typeof captainSchema>;
