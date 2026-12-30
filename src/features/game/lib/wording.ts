import type { RoundView } from '@/features/game/lib/round-view';

/** A sentence as French sets it: no line starts with a "?", ends with a "«" or cuts "est-ce", "a-t-il" or "vérifie-le". */
export const typeset = (text: string) =>
  text
    .replaceAll(/ (?=[:;?!»])/gu, '\u00A0')
    .replaceAll('« ', '«\u00A0')
    .replaceAll(/-(?=t-|(?:ils?|elles?|on|ce|les?|la)\b)/gu, '-\u2060');

export const ordinalOf = (place: number) => (place === 1 ? '1er' : `${place}e`);

export const progressOf = ({ position, total, isLast }: RoundView) =>
  isLast ? 'Dernière question, points doublés' : `Question ${position}\u00A0/\u00A0${total}`;

export const joinsNext = ({ isLast }: RoundView) =>
  `Tu joues à la prochaine ${isLast ? 'partie' : 'question'}.`;

/** What every screen writes until the stage has shown the winner. */
export const WINNER_TEASER = 'Et\u00A0le\u00A0gagnant est…';

export const suspenseOf = ({ step, type }: RoundView) => {
  if (step === 'fall') {
    return 'Qui va tomber ?';
  }

  return type === 'text' ? 'Les réponses sortent.' : 'Tout le monde court.';
};
