import type { TvPlayer } from '@/features/game/lib/round-view';

const HOLD_TIME = 1000;
const COUNT_TIME = 900;

/** When the lines of the ranking have their final totals and go to their places, in milliseconds. */
export const LINES_MOVE_AT = HOLD_TIME + COUNT_TIME;

type RankedPlayer = Pick<TvPlayer, 'points' | 'gain' | 'place' | 'placeBefore'>;

/**
 * The lines of the ranking in their final order, `elapsed` milliseconds after it appeared. `shift`
 * is how many lines below its final place a line still is.
 */
export function rankingLines<Player extends RankedPlayer>(players: Player[], elapsed: number) {
  const before = players.toSorted((a, b) => a.placeBefore - b.placeBefore);
  const left = 1 - Math.min(1, Math.max(0, elapsed - HOLD_TIME) / COUNT_TIME);
  const hasMoved = elapsed >= LINES_MOVE_AT;

  return players
    .toSorted((a, b) => a.place - b.place)
    .map((player, index) => ({
      player,
      points: Math.round(player.points - player.gain * left),
      place: hasMoved ? player.place : player.placeBefore,
      shift: hasMoved ? 0 : before.indexOf(player) - index,
      hasMoved,
    }));
}
