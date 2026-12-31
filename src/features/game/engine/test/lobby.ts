import type { Look } from '@/features/character/lib/look';
import { newGame, type Game } from '@/features/game/engine/game';
import { joinGame } from '@/features/game/engine/join';

export const LOOK: Look = { colour: 'red', hat: 'crown', face: 'happy' };

/** The game with one more player, whose secret is their name. */
export const join = (game: Game, name: string, look = LOOK) => {
  const joined = joinGame(game, { secret: name, name, look, now: 0 });

  if (typeof joined === 'string') {
    throw new TypeError(`${name} was refused: ${joined}`);
  }

  return joined;
};

/** A game that has not started. The first player is the captain. */
export const lobbyWith = (names: string[], look = LOOK) => {
  let game: Game = newGame('4821', 'tv', true);

  for (const name of names) {
    game = join(game, name, look);
  }

  return game;
};
