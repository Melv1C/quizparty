import type { Round } from '@/features/game/engine/game';
import type { ChoiceQuestion } from '@/features/game/engine/question';
import { platformFalls } from '@/features/game/lib/steps/falls';

import { recordAnswer, RIGHT_ANSWER_POINTS, type Rules } from './rules';

export const choiceRules = (round: Round, { type, choices, rightAnswer }: ChoiceQuestion) =>
  ({
    accepts: value => typeof value === 'number' && choices[value] !== undefined,
    withAnswer: (secret, answer) => recordAnswer(round, secret, answer),
    pointsOf: ({ value, speedBonus }) =>
      value === rightAnswer ? RIGHT_ANSWER_POINTS + speedBonus : 0,
    fallSeconds: () => platformFalls(choices.length).toldAt,
    viewOf: (view, isRightKnown) => ({
      ...view,
      type,
      choices,
      rightAnswer: isRightKnown ? rightAnswer : null,
    }),
  }) satisfies Rules;
