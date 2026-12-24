import type { Refusal, ServerMessage } from './messages';

const MAX_PLAYERS = 12;

interface Player {
  /** Known to this player's phone only: it proves who they are when they come back */
  secret: string;
  name: string;
}

export interface Game {
  code: string;
  /** In joining order: the first one is the captain */
  players: Player[];
}

export function newGame(code: string) {
  const game: Game = { code, players: [] };

  return game;
}

/** The game with one more player, or why they cannot join. */
export function joinGame(game: Game, player: Player) {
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

  return { ...game, players: [...game.players, { ...player, name }] } satisfies Game;
}

export const tvView = (game: Game) =>
  ({
    type: 'tv',
    code: game.code,
    players: game.players.map(player => player.name),
  }) satisfies ServerMessage;

/** What the phone that holds `secret` shows. */
export function playerView(game: Game, secret: string) {
  const index = game.players.findIndex(player => player.secret === secret);
  const player = game.players[index];

  if (player === undefined) {
    return { type: 'name-needed', refusal: null } satisfies ServerMessage;
  }

  return {
    type: 'player',
    name: player.name,
    isCaptain: index === 0,
    secret,
  } satisfies ServerMessage;
}
