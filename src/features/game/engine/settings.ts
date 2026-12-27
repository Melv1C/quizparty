import { LENGTHS } from '@/features/game/lib/limits';
import type { Pace, Settings } from '@/features/game/lib/options/settings';
import { OPTIONS, TYPES, type Option } from '@/features/game/lib/options/themes-and-types';

import type { Game } from './game';
import type { Question } from './question';

const TIMES: Record<Pace, Record<Question['type'], number>> = {
  fast: { choice: 10_000, number: 20_000, text: 20_000 },
  normal: { choice: 20_000, number: 30_000, text: 30_000 },
  relaxed: { choice: 30_000, number: 45_000, text: 45_000 },
};

/** The time to answer this question, in milliseconds. */
export const timeToAnswer = ({ settings }: Game, { type }: Question) => TIMES[settings.pace][type];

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
