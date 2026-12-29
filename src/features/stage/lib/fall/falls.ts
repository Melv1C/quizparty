import { createContext } from 'react';

import type { RoundView, TvPlayer } from '@/features/game/lib/round-view';

import { blockOrder, lieOrder, platformOrder, START_FALLS_AT } from './order';
import { playOnRuler } from './play-on-ruler';

/** When something falls to the bottom of the world, in seconds after the first tremor. */
export const FallsContext = createContext<number[]>([]);

/** When each platform, piece or block falls in this round, in seconds after the first tremor. */
export const fallsIn = (players: TvPlayer[], round: RoundView | null) => {
  if (round === null || round.rightAnswer === null || round.step === 'podium') {
    return [];
  }

  if (round.type === 'text') {
    return [...blockOrder(players, round.text).values()];
  }

  if (round.type === 'bluff') {
    return [START_FALLS_AT, ...lieOrder(players, round).falls.values()];
  }

  return [
    START_FALLS_AT,
    ...(round.type === 'choice'
      ? platformOrder(round).values()
      : playOnRuler(players, Number(round.rightAnswer)).pieces.map(({ fallsAt }) => fallsAt)),
  ];
};
