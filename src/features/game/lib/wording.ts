import type { AnswerValue } from './answer';
import { formatNumber } from './number';
import type { RoundView } from './round-view';
import type { PlayerView } from './screen-view';

/** A place in the ranking: "1er", "2e". */
export const ordinalOf = (place: number) => (place === 1 ? '1er' : `${place}e`);

/** What names a choice on every screen. */
export const letterOf = (choice: number) => 'ABCD'.charAt(choice);

/** How far the game is, on every screen: "Question 8 / 10", up to the last question. */
export const progressOf = ({ position, total, isLast }: RoundView) =>
  isLast ? 'Dernière question, points doublés' : `Question ${position}\u00A0/\u00A0${total}`;

/** An answer to this question, in words: the choice, the number with its unit, or the text. */
export const wordingOf = (round: RoundView, answer: AnswerValue) => {
  if (typeof answer === 'string') {
    return answer;
  }

  if (round.type === 'choice') {
    return round.choices[answer] ?? '';
  }

  return round.type === 'text' || round.unit === null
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

/** How a player's own screen tells them their result. The points of the last question come apart, as they double. */
export const resultTitle = ({ gain, answer }: PlayerView, { isLast }: RoundView) => {
  if (gain > 0) {
    return isLast ? 'Bien joué !' : `Bien joué ! +${gain} points`;
  }

  return answer === null ? 'Tu n’as pas répondu !' : 'Raté !';
};
