import type { ServerMessage } from '@/features/game/lib/messages';

export type TvView = Extract<ServerMessage, { type: 'tv' }>;

type Player = TvView['players'][number];

export type Cue = 'join' | 'answer' | 'run' | 'fall' | 'right' | 'ranking' | 'podium';

export type Music = 'lobby' | 'countdown';

const isAnswering = ({ hasAnswered }: Player) => hasAnswered;

const isWinning = ({ gain }: Player) => gain > 0;

const isAnyNew = (before: Player[], after: Player[], matches: (player: Player) => boolean) => {
  const known = new Set(before.filter(player => matches(player)).map(({ name }) => name));

  return after.some(player => matches(player) && !known.has(player.name));
};

const STEP_CUES = {
  question: [],
  run: ['run'],
  reveal: ['fall'],
  ranking: ['ranking'],
  podium: ['podium'],
} satisfies Record<NonNullable<TvView['round']>['step'], Cue[]>;

/** The sounds to play when the TV goes from `before` to `after`. */
export function cuesBetween(before: TvView, after: TvView) {
  const cues: Cue[] = [];
  const step = after.round?.step;
  const isNewStep = step !== before.round?.step;

  if (isAnyNew(before.players, after.players, () => true)) {
    cues.push('join');
  }

  if (step === 'question' && !isNewStep && isAnyNew(before.players, after.players, isAnswering)) {
    cues.push('answer');
  }

  if (step !== undefined && isNewStep) {
    cues.push(...STEP_CUES[step]);
  }

  if (step === 'reveal' && isAnyNew(isNewStep ? [] : before.players, after.players, isWinning)) {
    cues.push('right');
  }

  return cues;
}

/** What plays in the background, if anything. */
export const musicOf = ({ round }: TvView) => {
  if (round === null) {
    return 'lobby' satisfies Music;
  }

  return round.step === 'question' ? ('countdown' satisfies Music) : null;
};
