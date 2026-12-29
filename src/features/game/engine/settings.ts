import { LENGTHS } from '@/features/game/lib/limits';
import { TIMES, type Settings } from '@/features/game/lib/options/settings';
import { OPTIONS, TYPES, type Option } from '@/features/game/lib/options/themes-and-types';

import type { Game } from './game';
import type { Question } from './question';

/** The time to answer this type of question, or to vote, in milliseconds. */
export const timeToAnswer = ({ settings }: Game, type: Question['type'] | 'vote') =>
  TIMES[settings.pace][type];

export const changeSettings = (game: Game, change: Partial<Omit<Settings, 'off'>>) =>
  ({ ...game, settings: { ...game.settings, ...change } }) satisfies Game;

/** Turn these themes and types on or off, unless no type would be left. */
export function switchOptions(
  game: Game,
  { options, isOn }: { options: Option[]; isOn: boolean },
  count: (settings: Settings) => number,
) {
  const isOff = new Set(game.settings.off);
  const off = OPTIONS.filter(option => (options.includes(option) ? !isOn : isOff.has(option)));

  if (TYPES.every(type => off.includes(type))) {
    return game;
  }

  const settings = { ...game.settings, off };
  const left = count(settings);

  return { ...game, settings, lengths: LENGTHS.filter(length => length <= left) } satisfies Game;
}
