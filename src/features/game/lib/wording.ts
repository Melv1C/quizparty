import type { AnswerValue } from './answer';
import { formatNumber } from './number';
import type { RoundView } from './round-view';

/** A sentence as French sets it: no line starts with a "?", ends with a "«" or cuts "est-ce", "a-t-il" or "vérifie-le". */
export const typeset = (text: string) =>
  text
    .replaceAll(/ (?=[:;?!»])/gu, '\u00A0')
    .replaceAll('« ', '«\u00A0')
    .replaceAll(/-(?=t-|(?:ils?|elles?|on|ce|les?|la)\b)/gu, '-\u2060');

/** A place in the ranking: "1er", "2e". */
export const ordinalOf = (place: number) => (place === 1 ? '1er' : `${place}e`);

/** What names a choice on every screen. */
export const letterOf = (choice: number) => 'ABCDEFGHIJKLM'.charAt(choice);

/** How far the game is, on every screen: "Question 8 / 10", up to the last question. */
export const progressOf = ({ position, total, isLast }: RoundView) =>
  isLast ? 'Dernière question, points doublés' : `Question ${position}\u00A0/\u00A0${total}`;

type Answerable =
  | { type: 'choice' | 'bluff'; choices: string[] }
  | { type: 'number'; unit?: string | null }
  | { type: 'text' };

/** An answer to this question, in words: the choice with its letter, the number with its unit, or the text. */
export const wordingOf = (round: Answerable, answer: AnswerValue) => {
  if (typeof answer === 'string') {
    return answer;
  }

  if ('choices' in round) {
    return `${letterOf(answer)} · ${round.choices[answer] ?? ''}`;
  }

  return round.type === 'text' || !round.unit
    ? formatNumber(answer)
    : `${formatNumber(answer)}\u00A0${round.unit}`;
};

/** What happens on the stage while everyone waits for the result. */
export const suspenseOf = ({ step, type }: RoundView) => {
  if (step === 'fall') {
    return 'Qui va tomber ?';
  }

  return type === 'text' ? 'Les réponses sortent.' : 'Tout le monde court.';
};
