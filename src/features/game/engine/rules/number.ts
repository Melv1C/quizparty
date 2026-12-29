import type { Round } from '@/features/game/engine/game';
import type { NumberQuestion } from '@/features/game/engine/question';
import { CLOSEST_BONUS } from '@/features/game/lib/points';
import { PIECES_TOLD_AT } from '@/features/game/lib/steps/falls';

import { recordAnswer, type Rules } from './rules';

const MAX_CLOSENESS_POINTS = 100;

// WARNING: without rounding, 0.1 and 0.3 are not at the same distance of 0.2
const distanceBetween = (a: number, b: number) => Math.round(Math.abs(a - b) * 1e6) / 1e6;

export const numberRules = (round: Round, { type, rightAnswer, margin, unit }: NumberQuestion) =>
  ({
    accepts: value => typeof value === 'number',
    withAnswer: (secret, answer) => recordAnswer(round, secret, answer),
    pointsOf: ({ value }) => {
      const distance = distanceBetween(Number(value), rightAnswer);

      const isClosest = [...round.answers.values()].every(
        other => other === null || distanceBetween(Number(other.value), rightAnswer) >= distance,
      );

      const closeness = Math.max(0, 1 - distance / margin);

      return Math.round(MAX_CLOSENESS_POINTS * closeness) + (isClosest ? CLOSEST_BONUS : 0);
    },
    fallSeconds: () => PIECES_TOLD_AT,
    viewOf: (view, isRightKnown) => ({
      ...view,
      type,
      unit: unit ?? null,
      rightAnswer: isRightKnown ? rightAnswer : null,
    }),
  }) satisfies Rules;
