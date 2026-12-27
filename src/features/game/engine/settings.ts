import type { Pace, Settings } from '@/features/game/lib/options/settings';

import type { Game } from './game';
import type { Question } from './question';

const TIMES: Record<Pace, Record<Question['type'], number>> = {
  fast: { choice: 10_000, number: 20_000, text: 20_000 },
  normal: { choice: 20_000, number: 30_000, text: 30_000 },
  relaxed: { choice: 30_000, number: 45_000, text: 45_000 },
};

/** The time to answer this question, in milliseconds. */
export const timeToAnswer = ({ settings }: Game, { type }: Question) => TIMES[settings.pace][type];

export const changeSettings = (game: Game, change: Partial<Settings>) =>
  ({ ...game, settings: { ...game.settings, ...change } }) satisfies Game;
