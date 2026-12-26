import { enteredStep } from '@/features/game/lib/entered-step';
import type { RoundView, TvPlayer } from '@/features/game/lib/round-view';
import type { StageView } from '@/features/game/lib/screen-view';
import type { World } from '@/features/game/lib/worlds';

import type { Cue, Music } from './sounds';

/** What the sounds follow: the TV and a remote page hear the same. */
export type HeardView = StageView & { round: RoundView | null };

const isAnswering = ({ hasAnswered }: TvPlayer) => hasAnswered;

const isWinning = ({ gain }: TvPlayer) => gain > 0;

const isAnyNew = (
  before: TvPlayer[],
  after: TvPlayer[],
  matches: (player: TvPlayer) => boolean,
) => {
  const known = new Set(before.filter(player => matches(player)).map(({ name }) => name));

  return after.some(player => matches(player) && !known.has(player.name));
};

const stepCues = (world: World) =>
  ({
    question: [],
    run: ['run'],
    reveal: [`fall-${world}`],
    ranking: ['ranking'],
    podium: ['podium'],
  }) satisfies Record<RoundView['step'], Cue[]>;

/** The sounds to play when a screen goes from `before` to `after`. */
export function cuesBetween(before: HeardView, after: HeardView) {
  const cues: Cue[] = [];
  const step = after.round?.step;
  const newStep = enteredStep(before.round, after.round);

  if (isAnyNew(before.players, after.players, () => true)) {
    cues.push('join');
  }

  if (
    step === 'question' &&
    newStep === null &&
    isAnyNew(before.players, after.players, isAnswering)
  ) {
    cues.push('answer');
  }

  if (newStep !== null) {
    cues.push(...stepCues(after.world)[newStep]);
  }

  if (
    step === 'reveal' &&
    isAnyNew(newStep === null ? before.players : [], after.players, isWinning)
  ) {
    cues.push('right');
  }

  return cues;
}

export const musicOf = ({ round }: HeardView) => {
  if (round === null) {
    return 'lobby' satisfies Music;
  }

  return round.step === 'question' ? ('countdown' satisfies Music) : null;
};
