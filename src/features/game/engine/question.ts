import type { AnswerValue } from '@/features/game/lib/answer';

interface AnyQuestion {
  text: string;
  theme: string;
  /** One line, shown with the right answer */
  funFact: string;
}

interface ChoiceQuestion extends AnyQuestion {
  type: 'choice';
  /** From 2, such as "Vrai" and "Faux", to 4 */
  choices: [string, string] | [string, string, string] | [string, string, string, string];
  /** Index in `choices` */
  rightAnswer: 0 | 1 | 2 | 3;
}

/** The closer the number, the more points, and the closest wins a bonus. */
export interface NumberQuestion extends AnyQuestion {
  type: 'number';
  rightAnswer: number;
  /** How far from the right answer a number stops giving points for being close */
  margin: number;
  /** Written after every number, such as "km" */
  unit?: string;
}

/** Players type their answer. Accents, capitals, a leading article and small typos do not matter. */
interface TextQuestion extends AnyQuestion {
  type: 'text';
  /** The answer that the screens show */
  rightAnswer: string;
  /** What is also right */
  variants: string[];
}

export type Question = ChoiceQuestion | NumberQuestion | TextQuestion;

/** The time to answer, in milliseconds. */
export const COUNTDOWNS = { choice: 20_000, number: 30_000, text: 30_000 };

export const isPossible = (question: Question, value: AnswerValue) => {
  if (question.type === 'choice') {
    return typeof value === 'number' && question.choices[value] !== undefined;
  }

  return typeof value === (question.type === 'number' ? 'number' : 'string');
};
