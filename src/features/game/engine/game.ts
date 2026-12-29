import type { Look } from '@/features/character/lib/look';
import type { AnswerValue } from '@/features/game/lib/answer';
import { LENGTHS, type Length } from '@/features/game/lib/limits';
import { DEFAULT_SETTINGS, type Settings } from '@/features/game/lib/options/settings';
import type { Gesture, Line } from '@/features/game/lib/reactions';
import type { RoundView } from '@/features/game/lib/round-view';
import type { World, WorldChoice } from '@/features/game/lib/worlds';

import type { Proposal, Question } from './question';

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

interface Answer {
  value: AnswerValue;
  /** The time that was left on the question, in milliseconds */
  timeLeft: number;
  speedBonus: number;
}

export interface Round {
  step: RoundView['step'];
  question: Question;
  /** From 1 for the first question of the game, skipped ones included */
  position: number;
  /** The time to answer this step, in milliseconds */
  fullTime: number;
  /** The next questions of the game: none during the last one, which counts double */
  upcoming: Question[];
  /** When the question came: the vote of a bluff begins later */
  askedAt: number;
  beganAt: number;
  /** When the step ends by itself: the ranking and the podium stay until the captain goes on */
  endsAt: number | null;
  /** Since when the captain has stopped the game: nothing moves until they resume it */
  pausedAt: number | null;
  /** By secret: null for a player who has not answered, nothing for one who joined since */
  answers: Map<string, Answer | null>;
  /** What each player of a bluff wrote last, by secret, when someone had already taken it */
  takenLies: Map<string, string>;
  /** What the players of a bluff who are gone wrote: it stays for the vote */
  leftLies: Proposal[];
  /** Of a bluff, once everyone has written: an answer is then an index in them */
  proposals: Proposal[];
  /** The free-text answers that the captain accepted */
  accepted: string[];
  /** The secrets of the players who reported the question */
  reported: string[];
  /** When the players can react to this step: null when they cannot */
  reactionsAt: number | null;
  /** The last gesture of each player, by secret */
  gestures: Map<string, { gesture: Gesture; beganAt: number }>;
  /** The last line of each player, by secret */
  lines: Map<string, { line: Line; beganAt: number }>;
}

export interface Game {
  code: string;
  /** Known to the TV only: it brings back the same game after a reload */
  tvSecret: string;
  /** False when a player created it from their own page: nobody knows its `tvSecret` */
  hasTv: boolean;
  /** In joining order */
  players: Player[];
  /** The secret of the player who runs the game: the first one, until they are gone for too long */
  captain: string | null;
  /** The secrets of the players that the captain removed: they cannot come back */
  kicked: string[];
  pickedWorld: WorldChoice;
  /** The one on the TV */
  world: World;
  /** The one of the last game that started */
  playedWorld: World | null;
  /** For the next game, and locked during one */
  settings: Settings;
  /** The ones that enough questions of the settings can fill: all of them with the default ones */
  lengths: readonly Length[];
  round: Round | null;
}

export function newGame(code: string, tvSecret: string, hasTv: boolean) {
  const game: Game = {
    code,
    tvSecret,
    hasTv,
    players: [],
    captain: null,
    kicked: [],
    pickedWorld: 'surprise',
    world: 'toy-box',
    playedWorld: null,
    settings: DEFAULT_SETTINGS,
    lengths: LENGTHS,
    round: null,
  };

  return game;
}

export const isCaptain = ({ captain }: Game, secret: string) => captain === secret;

/** Whether everyone knows the right answer, and has their points. */
export const isRevealed = ({ step }: Round) =>
  step === 'reveal' || step === 'ranking' || step === 'podium';
