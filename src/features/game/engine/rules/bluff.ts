import { isTaken, ownLieOf } from '@/features/game/engine/bluff/lies';
import type { Round } from '@/features/game/engine/game';
import type { BluffQuestion } from '@/features/game/engine/question';
import { MAX_LIE_LENGTH, votesOn } from '@/features/game/lib/bluff/lies';
import { lieFalls } from '@/features/game/lib/steps/falls';

import { recordAnswer, RIGHT_ANSWER_POINTS, type Rules } from './rules';

/** The players write a lie during the `question`, then `vote` for any proposal but their own. */
export const bluffRules = (round: Round, question: BluffQuestion) => {
  const { step, proposals } = round;

  return {
    accepts: (value, secret) =>
      step === 'question'
        ? typeof value === 'string' && value.length <= MAX_LIE_LENGTH
        : typeof value === 'number' &&
          proposals[value] !== undefined &&
          value !== ownLieOf(round, secret),
    withAnswer: (secret, answer) =>
      step === 'question' && isTaken(round, question, answer.value)
        ? { ...round, takenLies: new Map(round.takenLies).set(secret, String(answer.value)) }
        : recordAnswer(round, secret, answer),
    pointsOf: ({ value }) => (proposals[Number(value)]?.isTrue ? RIGHT_ANSWER_POINTS : 0),
    fallSeconds: () => {
      const votes = votesOn(
        proposals.length,
        [...round.answers.values()].map(vote => vote?.value ?? null),
      );

      return lieFalls(votes.filter((_, index) => !proposals[index]?.isTrue)).toldAt;
    },
    viewOf: (view, isRightKnown) => {
      const right = proposals.findIndex(({ isTrue }) => isTrue);

      return {
        ...view,
        type: question.type,
        choices: proposals.map(({ text }) => text),
        authors: isRightKnown ? proposals.map(({ author }) => author?.name ?? null) : [],
        rightAnswer: isRightKnown && right !== -1 ? right : null,
      };
    },
  } satisfies Rules;
};
