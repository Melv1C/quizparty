import type { Game } from './game';
import { refusedAnswersOf, withGains } from './score';
import { isSameText } from './text-answer';

/** Remove a player other than the captain for good, and give the points of the question again. */
export function kickPlayer(game: Game, name: string) {
  const kicked = game.players.find(player => player.name === name);

  if (kicked === undefined || kicked.secret === game.captain) {
    return game;
  }

  const players = game.players.filter(player => player !== kicked);
  const left: Game = { ...game, players, kicked: [...game.kicked, kicked.secret] };
  const { round } = game;

  if (round === null) {
    return left;
  }

  const answers = new Map([...round.answers].filter(([other]) => other !== kicked.secret));

  return withGains(left, { ...round, answers });
}

/** Accept a refused free-text answer for everyone who gave it, during the reveal only. */
export function acceptAnswer(game: Game, answer: string) {
  const { round } = game;

  const canAccept =
    round?.step === 'reveal' && refusedAnswersOf(round).some(other => isSameText(other, answer));

  return canAccept ? withGains(game, { ...round, accepted: [...round.accepted, answer] }) : game;
}
