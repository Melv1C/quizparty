import type { AnswerValue } from '@/features/game/lib/answer';
import { formatNumber } from '@/features/game/lib/number';

export const letterOf = (choice: number) => String.fromCodePoint(65 + choice);

type Answerable =
  | { type: 'choice' | 'bluff'; choices: string[] }
  | { type: 'number'; unit?: string | null }
  | { type: 'text' };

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
