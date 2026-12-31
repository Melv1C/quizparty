import type { Look } from '@/features/character/lib/look';
import { MAX_PLAYERS } from '@/features/game/lib/limits';
import type { Refusal } from '@/features/game/lib/messages';

import { leaveGame } from './ending';
import type { Game } from './game';
import { freeColour } from './wardrobe';

const SEAT_ABSENCE = 30_000;

const withoutLongestAbsent = (game: Game, now: number) => {
  const [absent] = game.players
    .filter(
      ({ leftAt, hasPlayed }) => leftAt !== null && !hasPlayed && now - leftAt >= SEAT_ABSENCE,
    )
    .toSorted((one, other) => (one.leftAt ?? now) - (other.leftAt ?? now));

  return absent === undefined ? null : leaveGame(game, absent.secret);
};

/**
 * The game with one more player, or why they cannot join. A colour already taken is replaced. In a full game, they get
 * the seat of the player gone for the longest who never answered a question.
 */
export function joinGame(
  game: Game,
  { now, ...player }: { secret: string; name: string; look: Look; now: number },
) {
  const name = player.name.trim().replaceAll(/\s+/gu, ' ');

  if (!name) {
    return 'name-empty' satisfies Refusal;
  }

  const open = game.players.length < MAX_PLAYERS ? game : withoutLongestAbsent(game, now);

  if (open === null) {
    return 'game-full' satisfies Refusal;
  }

  if (open.players.some(other => other.name.toLowerCase() === name.toLowerCase())) {
    return 'name-taken' satisfies Refusal;
  }

  const look = { ...player.look, colour: freeColour(open, player.look.colour) };

  return {
    ...open,
    players: [
      ...open.players,
      { ...player, name, look, points: 0, hasPlayed: false, leftAt: null },
    ],
    captain: open.captain ?? player.secret,
  } satisfies Game;
}
