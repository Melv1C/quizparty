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
  /** What else its right answer could be called: a question that has them can be played as a bluff */
  otherWordings?: string[];
}

/** Players write lies, then vote for the truth among them. The wrong choices are ready-made lies. */
export interface BluffQuestion extends AnyQuestion {
  type: 'bluff';
  choices: string[];
  /** Index in `choices` */
  rightAnswer: number;
  otherWordings: string[];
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

/** What the players of a bluff can vote for. */
export interface Proposal {
  text: string;
  /** Null for the truth and for a ready-made lie */
  author: { secret: string; name: string } | null;
  isTrue: boolean;
}

export type Question = ChoiceQuestion | NumberQuestion | TextQuestion | BluffQuestion;

export const isPossible = (question: Exclude<Question, BluffQuestion>, value: AnswerValue) => {
  if (question.type === 'choice') {
    return typeof value === 'number' && question.choices[value] !== undefined;
  }

  return typeof value === (question.type === 'number' ? 'number' : 'string');
};
