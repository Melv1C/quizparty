import { isRevealed } from '@/features/game/lib/steps/steps';

import type { Game, Round } from './game';

/** Whether this player can report the question, or did: only those it was asked to, once they know its answer. */
export const reportOf = (round: Round | null, secret: string) => {
  if (round === null || !isRevealed(round) || !round.answers.has(secret)) {
    return null;
  }

  return round.reported.includes(secret) ? 'sent' : 'open';
};

export function reportQuestion(game: Game, secret: string) {
  const { round } = game;

  if (round === null || reportOf(round, secret) !== 'open') {
    return game;
  }

  return { ...game, round: { ...round, reported: [...round.reported, secret] } };
}
