import { lookSchema, type Look, type PickedLook } from '@/features/character/lib/look';

import type { Game } from './engine';

const COLOURS = lookSchema.shape.colour.options;

/** The colours of everyone except `secret`. */
export const takenColours = ({ players }: Game, secret: string) =>
  players.filter(player => player.secret !== secret).map(({ look }) => look.colour);

/** The colour itself, or the next one that nobody has. */
export const freeColour = ({ players }: Game, colour: Look['colour']) => {
  const taken = new Set(players.map(({ look }) => look.colour));
  const start = COLOURS.indexOf(colour);
  const wanted = [...COLOURS.slice(start), ...COLOURS.slice(0, start)];

  return wanted.find(other => !taken.has(other)) ?? colour;
};

/** Change what a player picked, before the game starts, unless someone else has the colour. */
export function changeLook(game: Game, { secret, change }: { secret: string; change: PickedLook }) {
  const isTaken = takenColours(game, secret).some(colour => colour === change.colour);

  if (game.round !== null || isTaken) {
    return game;
  }

  const players = game.players.map(player =>
    player.secret === secret ? { ...player, look: { ...player.look, ...change } } : player,
  );

  return { ...game, players } satisfies Game;
}
