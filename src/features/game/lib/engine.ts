import type { Look } from '@/features/character/lib/look';

import type { AnswerValue } from './answer';
import type { Refusal } from './messages';
import type { RoundView } from './round-view';
import { freeColour } from './wardrobe';

const MAX_PLAYERS = 12;

interface Player {
  /** Known to this player's phone only: it proves who they are when they come back */
  secret: string;
  name: string;
  /** Its colour is theirs alone */
  look: Look;
  points: number;
  /** Since when their phone is disconnected */
  leftAt: number | null;
}

interface AnyQuestion {
  text: string;
  theme: string;
  /** One line, shown with the right answer */
  funFact: string;
}

interface ChoiceQuestion extends AnyQuestion {
  type: 'choice';
  choices: [string, string, string, string];
  /** Index in `choices` */
  rightAnswer: 0 | 1 | 2 | 3;
}

/** The closest number wins. */
interface NumberQuestion extends AnyQuestion {
  type: 'number';
  rightAnswer: number;
  /** Written after every number, such as "km" */
  unit?: string;
}

/** Players type their answer. Accents, capitals, a leading article and small typos do not matter. */
interface TextQuestion extends AnyQuestion {
  type: 'text';
  /** The answer that the screens show */
  rightAnswer: string;
  /** What is also right */
  variants: string[];
}

export type Question = ChoiceQuestion | NumberQuestion | TextQuestion;

interface Answer {
  value: AnswerValue;
  speedBonus: number;
}

export interface Round {
  step: RoundView['step'];
  question: Question;
  /** The next questions of the game: none during the last one, which counts double */
  upcoming: Question[];
  beganAt: number;
  /** When the step ends by itself: the podium stays until the captain plays again */
  endsAt: number | null;
  /** Since when the captain has stopped the game: nothing moves until they resume it */
  pausedAt: number | null;
  /** By secret: null for a player who has not answered, nothing for one who joined since */
  answers: Map<string, Answer | null>;
  /** The free-text answers that the captain accepted */
  accepted: string[];
}

export interface Game {
  code: string;
  /** Known to the TV only: it brings back the same game after a reload */
  tvSecret: string;
  /** In joining order */
  players: Player[];
  /** The secret of the player who runs the game: the first one, until they are gone for too long */
  captain: string | null;
  /** The secrets of the players that the captain removed: they cannot come back */
  kicked: string[];
  round: Round | null;
}

export function newGame(code: string, tvSecret: string) {
  const game: Game = {
    code,
    tvSecret,
    players: [],
    captain: null,
    kicked: [],
    round: null,
  };

  return game;
}

/** The game with one more player, or why they cannot join. A colour already taken is replaced. */
export function joinGame(game: Game, player: { secret: string; name: string; look: Look }) {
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

  const look = { ...player.look, colour: freeColour(game, player.look.colour) };

  return {
    ...game,
    players: [...game.players, { ...player, name, look, points: 0, leftAt: null }],
    captain: game.captain ?? player.secret,
  } satisfies Game;
}

/** Whether `secret` is the captain. */
export const isCaptain = ({ captain }: Game, secret: string) => captain === secret;
