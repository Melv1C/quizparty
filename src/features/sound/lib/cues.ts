import { enteredStep, isAnswering } from '@/features/game/lib/entered-step';
import type { RoundView, TvPlayer } from '@/features/game/lib/round-view';
import type { StageView } from '@/features/game/lib/screen-view';
import { fallsIn } from '@/features/stage/lib/fall/falls';

import type { Cue, Music } from './sounds';

/** What the sounds follow: the TV and a remote page hear the same. */
export type HeardView = StageView & { round: RoundView | null };

const hasAnswered = (player: TvPlayer) => player.hasAnswered;

const isRight = (player: TvPlayer) => player.isRight;

const isAnyNew = (
  before: TvPlayer[],
  after: TvPlayer[],
  matches: (player: TvPlayer) => boolean,
) => {
  const known = new Set(before.filter(player => matches(player)).map(({ name }) => name));

  return after.some(player => matches(player) && !known.has(player.name));
};

const STEP_CUES = {
  question: [],
  vote: [],
  run: ['run'],
  fall: [],
  reveal: [],
  ranking: ['ranking'],
  podium: ['podium'],
} satisfies Record<RoundView['step'], Cue[]>;

const isNew = (before: { beganAt: number } | null | undefined, after: { beganAt: number }) =>
  before?.beganAt !== after.beganAt;

const reactionCues = (before: TvPlayer[], after: TvPlayer[]) => {
  const known = new Map(before.map(player => [player.name, player]));

  return after.flatMap(({ name, gesture, line }) => {
    const cues: Cue[] = [];

    if (gesture !== null && isNew(known.get(name)?.gesture, gesture)) {
      cues.push(`gesture-${gesture.gesture}`);
    }

    if (line !== null && isNew(known.get(name)?.line, line)) {
      cues.push('line');
    }

    return cues;
  });
};

/** The sounds to play when a screen goes from `before` to `after`. */
export function cuesBetween(before: HeardView, after: HeardView) {
  const cues: Cue[] = [];
  const step = after.round?.step;
  const newStep = enteredStep(before.round, after.round);

  if (isAnyNew(before.players, after.players, () => true)) {
    cues.push('join');
  }

  if (
    after.round !== null &&
    isAnswering(after.round) &&
    newStep === null &&
    isAnyNew(before.players, after.players, hasAnswered)
  ) {
    cues.push('answer');
  }

  if (newStep !== null) {
    cues.push(...STEP_CUES[newStep]);
  }

  if (
    step === 'reveal' &&
    isAnyNew(newStep === null ? before.players : [], after.players, isRight)
  ) {
    cues.push('right');
  }

  cues.push(...reactionCues(before.players, after.players));

  return cues;
}

/** When something falls, in seconds from now, when a screen goes from `before` to `after`. */
export const fallsBetween = (before: HeardView, after: HeardView) =>
  enteredStep(before.round, after.round) === 'fall' ? fallsIn(after.players, after.round) : [];

export const musicOf = ({ round }: HeardView) => {
  if (round === null) {
    return 'lobby' satisfies Music;
  }

  return isAnswering(round) ? ('countdown' satisfies Music) : null;
};
