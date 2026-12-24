import type { Refusal } from './messages';
import type { RoundView } from './round-view';

const MAX_PLAYERS = 12;

interface Player {
  /** Known to this player's phone only: it proves who they are when they come back */
  secret: string;
  name: string;
  points: number;
}

/** A multiple-choice question. */
export interface Question {
  text: string;
  choices: [string, string, string, string];
  /** Index in `choices` */
  rightChoice: 0 | 1 | 2 | 3;
  theme: string;
  /** One line, shown with the right answer */
  funFact: string;
}

interface Answer {
  choice: number;
  speedBonus: number;
}

export interface Round {
  step: RoundView['step'];
  question: Question;
  /** The next questions of the game: none during the last one, which counts double */
  upcoming: Question[];
  /** When the step ends by itself: the podium stays until the captain plays again */
  endsAt: number | null;
  /** By secret: null for a player who has not answered, nothing for one who joined since */
  answers: Map<string, Answer | null>;
}

export interface Game {
  code: string;
  /** In joining order: the first one is the captain */
  players: Player[];
  round: Round | null;
}

export function newGame(code: string) {
  const game: Game = { code, players: [], round: null };

  return game;
}

/** The game with one more player, or why they cannot join. */
export function joinGame(game: Game, player: { secret: string; name: string }) {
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

  return { ...game, players: [...game.players, { ...player, name, points: 0 }] } satisfies Game;
}
