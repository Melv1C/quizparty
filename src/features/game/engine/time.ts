import { stepEndOf } from './clock';
import type { Game } from './game';
import { handoverAt, updatePresence } from './presence';
import { reactionsChangeAt } from './reactions';
import { moveOn } from './round';

/** The game as it is now, with these players connected. `shuffle` puts what they vote for in a random order. */
export const advance = (
  game: Game,
  presence: Parameters<typeof updatePresence>[1],
  shuffle: Parameters<typeof moveOn>[2],
) => moveOn(updatePresence(game, presence), presence.now, shuffle);

/** The next time when the game changes by itself, if it does. */
export const nextChangeAt = (game: Game, now: number) => {
  const times = [stepEndOf(game), handoverAt(game), reactionsChangeAt(game, now)].filter(
    time => time !== null,
  );

  return times.length === 0 ? null : Math.min(...times);
};
