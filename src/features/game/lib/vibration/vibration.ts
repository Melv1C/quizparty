import type { PlayerView } from '@/features/game/lib/screen-view';
import { enteredStep } from '@/features/game/lib/steps/moment';
import { isAnswering } from '@/features/game/lib/steps/steps';

const LAST_SECONDS = [3000, 2000, 1000];

/** Milliseconds of vibration, then of rest, and so on. */
export const START = [200, 100, 200];
export const LAST_SECOND = [80];
export const WIN = [80, 60, 80, 60, 300];
export const MISS = [500];

/** How a phone vibrates when its screen goes from `before` to `after`, if it does. */
export function vibrationBetween(before: PlayerView, after: PlayerView) {
  const step = after.isWaiting ? null : enteredStep(before.round, after.round);

  if (step === 'reveal') {
    return after.isRight ? WIN : MISS;
  }

  return step !== null && isAnswering({ step }) ? START : null;
}

/** When to vibrate for the last seconds of a countdown, in milliseconds from now. */
export const lastPulses = (timeLeft: number) =>
  LAST_SECONDS.map(second => timeLeft - second).filter(delay => delay > 0);
