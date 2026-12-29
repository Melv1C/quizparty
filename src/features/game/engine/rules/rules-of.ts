import type { Round } from '@/features/game/engine/game';

import { bluffRules } from './bluff';
import { choiceRules } from './choice';
import { numberRules } from './number';
import type { Rules } from './rules';
import { textRules } from './text';

export const rulesOf: (round: Round) => Rules = round => {
  const { question } = round;

  if (question.type === 'choice') {
    return choiceRules(round, question);
  }

  if (question.type === 'number') {
    return numberRules(round, question);
  }

  return question.type === 'text' ? textRules(round, question) : bluffRules(round, question);
};
