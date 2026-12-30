import { createContext } from 'react';

import type { RoundView } from '@/features/game/lib/round-view';
import type { Part } from '@/features/stage/lib/part';

import type { Hole } from './fall/hole';
import type { SetPlan } from './sets/set';

export const stageStepOf: (round: RoundView | null) => Part['step'] = round => {
  if (round === null) {
    return 'lobby';
  }

  if (round.step === 'vote') {
    return 'question';
  }

  return round.step === 'fall' || round.step === 'ranking' ? 'reveal' : round.step;
};

export const SetContext = createContext<
  Pick<SetPlan, 'falls' | 'isWide'> & {
    step: Part['step'];
    /** The hole that pulls in what falls: null in a world with a ground */
    hole: Hole | null;
  }
>({ step: 'lobby', falls: [], isWide: false, hole: null });
