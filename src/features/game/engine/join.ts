import type { Look } from '@/features/character/lib/look';
import { MAX_PLAYERS } from '@/features/game/lib/limits';
import type { Refusal } from '@/features/game/lib/messages';

import type { Game } from './game';
import { freeColour } from './wardrobe';

/** The game with one more player, or why they cannot join. A colour already taken is replaced. */
export function joinGame(game: Game, player: { secret: string; name: string; look: Look }) {
  const name = player.name.trim().replaceAll(/\s+/gu, ' ');

  if (!name) {
    return 'name-empty' satisfies Refusal;
  }

  if (game.players.length >= MAX_PLAYERS) {
    return 'game-full' satisfies Refusal;
  }

  if (game.players.some(other => other.name.toLowerCase() === name.toLowerCase())) {
    return 'name-taken' satisfies Refusal;
  }

  const look = { ...player.look, colour: freeColour(game, player.look.colour) };

  return {
    ...game,
    players: [...game.players, { ...player, name, look, points: 0, leftAt: null }],
    captain: game.captain ?? player.secret,
  } satisfies Game;
}
