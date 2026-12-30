import * as z from 'zod';

import type { Step } from '@/features/game/lib/steps/steps';

export const LINES = {
  right: ['Facile !', 'Trop fort', 'J’ai eu chaud', 'Bien joué', 'Au hasard !', 'Plouf !'],
  wrong: [
    'C’est truqué !',
    'Je le savais !',
    'N’importe quoi',
    'Revanche !',
    'Elle est bonne',
    'Aïe',
  ],
  ranking: ['J’arrive !', 'Profite bien', 'Pas mal', 'C’est pas fini', 'Quel niveau', 'Oh non'],
  podium: ['Merci, merci', 'On refait !', 'Bravo !', 'J’étais fatigué', 'Volé !', 'Quel talent'],
};

/** A line that a player can say, as `index` in the `LINES` of its moment. */
export const lineSchema = z
  .object({ moment: z.enum(['right', 'wrong', 'ranking', 'podium']), index: z.int().min(0) })
  .refine(({ moment, index }) => index < LINES[moment].length, 'There is no such line');

export type Line = z.infer<typeof lineSchema>;

export const momentOf = (step: Step, isRight: boolean) => {
  if (step === 'ranking' || step === 'podium') {
    return step;
  }

  return isRight ? 'right' : 'wrong';
};
