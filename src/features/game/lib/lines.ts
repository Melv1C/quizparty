import type { Line } from './reactions';
import type { RoundView } from './round-view';

/** What players can say, at each moment. */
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
} satisfies Record<Line['moment'], string[]>;

/** The moment whose lines a player can say. They are right when they won points on this question. */
export const momentOf = (step: RoundView['step'], gain: number) => {
  if (step === 'ranking' || step === 'podium') {
    return step;
  }

  return gain > 0 ? 'right' : 'wrong';
};
