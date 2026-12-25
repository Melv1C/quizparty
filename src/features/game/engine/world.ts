import { WORLDS, type World, type WorldChoice } from '@/features/game/lib/worlds';

import type { Game } from './game';

/** Pick the world of the next game, which the TV shows at once unless it is a surprise. */
export const pickWorld = (game: Game, choice: WorldChoice) =>
  ({
    ...game,
    pickedWorld: choice,
    world: choice === 'surprise' ? game.world : choice,
  }) satisfies Game;

/** The game in the world it starts in. A surprise is never the world of the game before. */
export function enterWorld(game: Game, drawWorld: (worlds: World[]) => World) {
  const world =
    game.pickedWorld === 'surprise'
      ? drawWorld(WORLDS.filter(other => other !== game.playedWorld))
      : game.pickedWorld;

  return { ...game, world, playedWorld: world } satisfies Game;
}
