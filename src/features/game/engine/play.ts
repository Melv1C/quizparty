import type { ClientMessage } from '@/features/game/lib/messages';
import type { Settings } from '@/features/game/lib/options/settings';
import type { Option } from '@/features/game/lib/options/themes-and-types';
import type { World } from '@/features/game/lib/worlds';

import { acceptAnswer, kickPlayer } from './captain';
import { pauseGame, resumeGame } from './clock';
import { leaveGame, stopGame } from './ending';
import { isCaptain, type Game } from './game';
import type { Question } from './question';
import { playGesture, sayLine } from './reactions';
import { reportQuestion } from './report';
import { answerQuestion, canStart, isBetweenGames, skipStep, startGame } from './round';
import { changeSettings } from './settings';
import { changeLook } from './wardrobe';
import { enterWorld, pickWorld } from './world';

type Messages = { [Message in ClientMessage as Message['type']]: Message };

interface Moment {
  /** Who sends the message */
  secret: string;
  now: number;
  /** Take questions for a new game */
  draw: (length: number, settings: Settings) => Question[];
  /** How many questions are left once these themes and types are off */
  count: (off: Option[]) => number;
  /** Pick one of these at random */
  drawWorld: (worlds: World[]) => World;
}

type Handlers<Type extends keyof Messages> = {
  [Key in Type]: (game: Game, message: Messages[Key], moment: Moment) => Game;
};

const EVERYONE = {
  answer: (game, { answer }, { secret, now }) => answerQuestion(game, { secret, answer, now }),
  gesture: (game, { gesture }, { secret, now }) => playGesture(game, { secret, gesture, now }),
  line: (game, { line }, { secret, now }) => sayLine(game, { secret, line, now }),
  look: (game, { change }, { secret }) => changeLook(game, { secret, change }),
  report: (game, _, { secret }) => reportQuestion(game, secret),
  leave: (game, _, { secret }) => leaveGame(game, secret),
} satisfies Partial<Handlers<keyof Messages>>;

const CAPTAIN = {
  start: (game, { length }, { now, draw, drawWorld }) =>
    canStart(game) && game.lengths.includes(length)
      ? startGame(enterWorld(game, drawWorld), draw(length, game.settings), now)
      : game,
  world: (game, { world }) => (isBetweenGames(game) ? pickWorld(game, world) : game),
  settings: (game, { change }, { count }) =>
    isBetweenGames(game) ? changeSettings(game, change, count) : game,
  kick: (game, { name }) => kickPlayer(game, name),
  accept: (game, { answer }) => acceptAnswer(game, answer),
  pause: (game, _, { now }) => pauseGame(game, now),
  resume: (game, _, { now }) => resumeGame(game, now),
  skip: (game, _, { now }) => skipStep(game, now),
  stop: game => stopGame(game),
} satisfies Partial<Handlers<keyof Messages>>;

const HANDLERS: Handlers<keyof typeof EVERYONE | keyof typeof CAPTAIN> = {
  ...EVERYONE,
  ...CAPTAIN,
};

type PlayType = keyof typeof HANDLERS;

export type PlayMessage = Messages[PlayType];

const handle = <Type extends PlayType>(
  type: Type,
  message: Messages[Type],
  { game, moment }: { game: Game; moment: Moment },
) => HANDLERS[type](game, message, moment);

/** The game after the player who holds `secret` did this, or the same game if they may not do it now. */
export const play = (game: Game, { message, ...moment }: { message: PlayMessage } & Moment) =>
  message.type in CAPTAIN && !isCaptain(game, moment.secret)
    ? game
    : handle(message.type, message, { game, moment });
