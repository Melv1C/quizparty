import type { ServerMessage } from '@/features/game/lib/messages';
import { isRevealed } from '@/features/game/lib/steps/steps';

export type TvView = Extract<ServerMessage, { type: 'tv' }>;

export type PlayerView = Extract<ServerMessage, { type: 'player' }>;

/** What the 3D scene shows, besides the round. */
export type StageView = NonNullable<PlayerView['stage']>;

/** The colour under a player's screen: it changes with the moment of the game, and with their result. */
export const floorOf = ({ round, isRight, isWaiting }: PlayerView) => {
  if (round === null) {
    return 'lobby';
  }

  if (round.step === 'podium') {
    return 'podium';
  }

  if (!isRevealed(round) || isWaiting) {
    return round.type === 'bluff' ? 'bluff' : 'question';
  }

  return isRight ? 'right' : 'wrong';
};
