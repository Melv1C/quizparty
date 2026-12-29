import { withoutPlayer } from './bluff/lies';
import { isRevealed, type Game } from './game';
import { nextCaptain } from './presence';

/** Back to the lobby, with the same players and no points. */
export const stopGame = (game: Game) =>
  ({
    ...game,
    players: game.players.map(player => ({ ...player, points: 0 })),
    round: null,
  }) satisfies Game;

/** Remove a player who wants to go. The others keep the points that the reveal gave them. */
export function leaveGame(game: Game, secret: string) {
  const gone = game.players.find(player => player.secret === secret);
  const players = game.players.filter(player => player !== gone);

  if (players.length === 0) {
    return { ...game, players, captain: null, round: null } satisfies Game;
  }

  const captain =
    game.captain === secret ? (nextCaptain(game) ?? players[0])?.secret : game.captain;

  const { round } = game;

  return {
    ...game,
    players,
    captain: captain ?? null,
    round:
      round === null || gone === undefined || isRevealed(round)
        ? round
        : withoutPlayer(round, gone),
  } satisfies Game;
}
