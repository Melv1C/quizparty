import { isAnswering } from './entered-step';
import type { ServerMessage } from './messages';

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

  if (isAnswering(round) || round.step === 'run' || round.step === 'fall' || isWaiting) {
    return 'question';
  }

  return isRight ? 'right' : 'wrong';
};
