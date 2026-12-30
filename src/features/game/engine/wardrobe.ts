import { lookSchema, type Look, type PickedLook } from '@/features/character/lib/look';

import type { Game } from './game';

const COLOURS = lookSchema.shape.colour.options;

export const takenColours = ({ players }: Game, secret: string) =>
  players.filter(player => player.secret !== secret).map(({ look }) => look.colour);

export const freeColour = ({ players }: Game, colour: Look['colour']) => {
  const taken = new Set(players.map(({ look }) => look.colour));
  const start = COLOURS.indexOf(colour);
  const wanted = [...COLOURS.slice(start), ...COLOURS.slice(0, start)];

  return wanted.find(other => !taken.has(other)) ?? colour;
};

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
