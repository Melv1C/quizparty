import type { Answer, Round } from '@/features/game/engine/game';
import type { AnswerValue } from '@/features/game/lib/answer';
import type { AnyRoundView, RoundView } from '@/features/game/lib/round-view';

/** How a round of one type of question is played. */
export interface Rules {
  /** Whether a player can send this now */
  accepts: (value: AnswerValue, secret: string) => boolean;
  /** The round once this player has answered */
  withAnswer: (secret: string, answer: Answer) => Round;
  /** What an answer is worth: nothing when it is wrong */
  pointsOf: (answer: Answer) => number;
  /** How long the wrong answers take to fall, in seconds */
  fallSeconds: () => number;
  /** What a screen sees. The right answer stays secret until `isRightKnown`. */
  viewOf: (view: AnyRoundView, isRightKnown: boolean) => RoundView;
}

export const RIGHT_ANSWER_POINTS = 100;

export const recordAnswer = (round: Round, secret: string, answer: Answer) =>
  ({ ...round, answers: new Map(round.answers).set(secret, answer) }) satisfies Round;
