import type { ClientMessage } from '@/features/game/lib/messages';
import type { Settings } from '@/features/game/lib/options/settings';
import type { World } from '@/features/game/lib/worlds';

import { acceptAnswer, kickPlayer } from './captain';
import { pauseGame, resumeGame } from './clock';
import { leaveGame, stopGame } from './ending';
import { isCaptain, type Game } from './game';
import type { Question } from './question';
import { playGesture, sayLine } from './reactions';
import { reportQuestion } from './report';
import { answerQuestion, canStart, isBetweenGames, skipStep, startGame } from './round';
import { changeSettings, switchOptions } from './settings';
import { changeLook } from './wardrobe';
import { enterWorld, pickWorld } from './world';

export type PlayMessage = Exclude<
  ClientMessage,
  { type: 'host' | 'create' | 'enter' | 'join' | 'place' | 'ping' }
>;

type CaptainMessage = Exclude<
  PlayMessage,
  { type: 'answer' | 'gesture' | 'line' | 'look' | 'report' | 'leave' }
>;

interface Moment {
  now: number;
  /** Take questions for a new game */
  draw: (length: number, settings: Settings) => Question[];
  /** How many questions these settings leave */
  count: (settings: Settings) => number;
  /** Pick one of these at random */
  drawWorld: (worlds: World[]) => World;
}

const command = (game: Game, message: CaptainMessage, { now, draw, count, drawWorld }: Moment) => {
  if (message.type === 'start') {
    return canStart(game) && game.lengths.includes(message.length)
      ? startGame(enterWorld(game, drawWorld), draw(message.length, game.settings), now)
      : game;
  }

  if (message.type === 'world') {
    return isBetweenGames(game) ? pickWorld(game, message.world) : game;
  }

  if (message.type === 'settings') {
    return isBetweenGames(game) ? changeSettings(game, message.change) : game;
  }

  if (message.type === 'switch') {
    return isBetweenGames(game) ? switchOptions(game, message, count) : game;
  }

  if (message.type === 'kick') {
    return kickPlayer(game, message.name);
  }

  if (message.type === 'accept') {
    return acceptAnswer(game, message.answer);
  }

  if (message.type === 'stop') {
    return stopGame(game);
  }

  return { pause: pauseGame, resume: resumeGame, skip: skipStep }[message.type](game, now);
};

/** The game after the player who holds `secret` did this, or the same game if they may not do it now. */
export function play(
  game: Game,
  { secret, message, ...moment }: { secret: string; message: PlayMessage } & Moment,
) {
  if (message.type === 'look') {
    return changeLook(game, { secret, change: message.change });
  }

  if (message.type === 'answer') {
    return answerQuestion(game, { secret, answer: message.answer, now: moment.now });
  }

  if (message.type === 'gesture') {
    return playGesture(game, { secret, gesture: message.gesture, now: moment.now });
  }

  if (message.type === 'line') {
    return sayLine(game, { secret, line: message.line, now: moment.now });
  }

  if (message.type === 'report') {
    return reportQuestion(game, secret);
  }

  if (message.type === 'leave') {
    return leaveGame(game, secret);
  }

  return isCaptain(game, secret) ? command(game, message, moment) : game;
}
