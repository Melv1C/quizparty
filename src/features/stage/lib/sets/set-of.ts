import type { RoundView, TvPlayer } from '@/features/game/lib/round-view';

import { bluffSet } from './bluff';
import { choiceSet } from './choice';
import { LOBBY_SET } from './lobby';
import { numberSet } from './number';
import { podiumSet } from './podium';
import { textSet } from './text';

export const setOf = (players: TvPlayer[], round: RoundView | null) => {
  if (round === null) {
    return LOBBY_SET;
  }

  if (round.step === 'podium') {
    return podiumSet(players);
  }

  if (round.type === 'choice') {
    return choiceSet(players, round);
  }

  if (round.type === 'number') {
    return numberSet(players, round);
  }

  return round.type === 'text' ? textSet(players, round) : bluffSet(players, round);
};

export type StageSet = ReturnType<typeof setOf>;
