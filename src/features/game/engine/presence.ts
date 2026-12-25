import type { Game } from './game';

const CAPTAIN_ABSENCE = 30_000;

/** The next connected player in joining order, if there is one. */
export const nextCaptain = ({ players, captain }: Game) => {
  const index = players.findIndex(({ secret }) => secret === captain);

  return [...players.slice(index + 1), ...players.slice(0, index)].find(
    ({ leftAt }) => leftAt === null,
  );
};

/** When the next connected player becomes the captain: null while the captain is there, or nobody else is. */
export function handoverAt(game: Game) {
  const leftAt = game.players.find(({ secret }) => secret === game.captain)?.leftAt ?? null;

  return leftAt === null || nextCaptain(game) === undefined ? null : leftAt + CAPTAIN_ABSENCE;
}

/** Note who is connected, and replace a captain who has been gone for too long. */
export function updatePresence(
  game: Game,
  { now, connected }: { now: number; connected: Set<string> },
) {
  const players = game.players.map(player => ({
    ...player,
    leftAt: connected.has(player.secret) ? null : (player.leftAt ?? now),
  }));

  const seen: Game = { ...game, players };
  const handover = handoverAt(seen);

  return handover !== null && now >= handover
    ? { ...seen, captain: nextCaptain(seen)?.secret ?? seen.captain }
    : seen;
}
