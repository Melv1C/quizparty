import { LENGTHS } from '@/features/game/lib/limits';
import { TIMES } from '@/features/game/lib/options/pace';
import type { Settings, SettingsChange } from '@/features/game/lib/options/settings';
import { OPTIONS, TYPES, type Option } from '@/features/game/lib/options/themes-and-types';

import type { Game } from './game';
import type { Question } from './question';

/** The time to answer this type of question, or to vote, in milliseconds. */
export const timeToAnswer = ({ settings }: Game, type: Question['type'] | 'vote') =>
  TIMES[settings.pace][type];

const switchOptions = (
  game: Game,
  { turnOn, turnOff }: { turnOn: Option[]; turnOff: Option[] },
  count: (off: Option[]) => number,
) => {
  const isOff = new Set([
    ...game.settings.off.filter(option => !turnOn.includes(option)),
    ...turnOff,
  ]);

  if (turnOn.length + turnOff.length === 0 || TYPES.every(type => isOff.has(type))) {
    return game;
  }

  const settings: Settings = {
    ...game.settings,
    off: OPTIONS.filter(option => isOff.has(option)),
  };

  const left = count(settings.off);

  return { ...game, settings, lengths: LENGTHS.filter(length => length <= left) } satisfies Game;
};

/** The game with these settings. The themes and the types stay as they are when no type would be left. `count` tells how many questions the ones turned off leave. */
export function changeSettings(
  game: Game,
  { turnOn = [], turnOff = [], ...change }: SettingsChange,
  count: (off: Option[]) => number,
) {
  const switched = switchOptions(game, { turnOn, turnOff }, count);

  return Object.keys(change).length === 0
    ? switched
    : ({ ...switched, settings: { ...switched.settings, ...change } } satisfies Game);
}
