import { withoutPlayer } from './bluff/lies';
import type { Game, Round } from './game';
import { refusedAnswersOf } from './rules/text';
import { withGains } from './score';
import { isSameText } from './text-answer';

export function kickPlayer(game: Game, name: string) {
  const kicked = game.players.find(player => player.name === name);

  if (kicked === undefined || kicked.secret === game.captain) {
    return game;
  }

  const players = game.players.filter(player => player !== kicked);
  const left: Game = { ...game, players, kicked: [...game.kicked, kicked.secret] };
  const { round } = game;

  return round === null ? left : withGains(left, withoutPlayer(round, kicked));
}

/** The answers that the captain can accept now. */
export const acceptableAnswersOf = (round: Round | null) =>
  round?.step === 'reveal' ? refusedAnswersOf(round) : [];

export function acceptAnswer(game: Game, answer: string) {
  const { round } = game;

  const canAccept = acceptableAnswersOf(round).some(other => isSameText(other, answer));

  return round !== null && canAccept
    ? withGains(game, { ...round, accepted: [...round.accepted, answer] })
    : game;
}
