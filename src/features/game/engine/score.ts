import { LAST_QUESTION_FACTOR } from '@/features/game/lib/points';
import { isRevealed } from '@/features/game/lib/steps/steps';

import { trappedBy } from './bluff/lies';
import type { Game, Round } from './game';
import { rulesOf } from './rules/rules-of';

const TRAP_POINTS = 25;

const answerPoints = (round: Round, secret: string) => {
  const answer = round.answers.get(secret) ?? null;

  return answer === null ? 0 : rulesOf(round).pointsOf(answer);
};

/** What the answer of a player is worth, with what their lie brings, double for the last question. It is a secret before the characters fall. */
export const worthOf = (round: Round, secret: string) =>
  (answerPoints(round, secret) + TRAP_POINTS * trappedBy(round, secret)) *
  (round.upcoming.length === 0 ? LAST_QUESTION_FACTOR : 1);

/** What a player won in this round: nothing before the reveal. */
export const gainOf = (round: Round | null, secret: string) =>
  round !== null && isRevealed(round) ? worthOf(round, secret) : 0;

/** Whether a player found the answer, which a trap does not need: false before the reveal. */
export const wasRight = (round: Round | null, secret: string) =>
  round !== null && isRevealed(round) && answerPoints(round, secret) > 0;

/** The game with this round, and the points it gives instead of those it gave before. */
export const withGains = (game: Game, round: Round) => {
  const players = game.players.map(player => {
    const won = gainOf(round, player.secret) - gainOf(game.round, player.secret);

    return { ...player, points: player.points + won };
  });

  return { ...game, players, round };
};
