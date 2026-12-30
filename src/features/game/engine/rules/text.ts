import type { Round } from '@/features/game/engine/game';
import type { TextQuestion } from '@/features/game/engine/question';
import { isSameText, matchesText } from '@/features/game/engine/text-answer';
import type { AnswerValue } from '@/features/game/lib/answer';
import { PIECES_TOLD_AT } from '@/features/game/lib/steps/falls';

import { recordAnswer, RIGHT_ANSWER_POINTS, type Rules } from './rules';

const isRight = ({ accepted }: Round, question: TextQuestion, value: AnswerValue) => {
  const text = String(value);

  return (
    matchesText(text, [question.rightAnswer, ...question.variants]) ||
    accepted.some(other => isSameText(other, text))
  );
};

/** The free-text answers that are not right, without the identical ones: none on another question. */
export const refusedAnswersOf = (round: Round) => {
  const { question, answers } = round;

  if (question.type !== 'text') {
    return [];
  }

  const refused = [...answers.values()].flatMap(answer =>
    answer === null || isRight(round, question, answer.value) ? [] : [String(answer.value)],
  );

  return refused.filter(
    (text, index) => refused.findIndex(other => isSameText(other, text)) === index,
  );
};

export const textRules = (round: Round, question: TextQuestion) =>
  ({
    accepts: value => typeof value === 'string',
    withAnswer: (secret, answer) => recordAnswer(round, secret, answer),
    pointsOf: ({ value, speedBonus }) =>
      isRight(round, question, value) ? RIGHT_ANSWER_POINTS + speedBonus : 0,
    fallSeconds: () => PIECES_TOLD_AT,
    viewOf: (view, isRightKnown) => ({
      ...view,
      type: question.type,
      rightAnswer: isRightKnown ? question.rightAnswer : null,
    }),
  }) satisfies Rules;
