import type { ServerMessage } from './messages';

type PlayerView = Extract<ServerMessage, { type: 'player' }>;

const LAST_SECONDS = [3000, 2000, 1000];

/** Milliseconds of vibration, then of rest, and so on. */
export const START = [200, 100, 200];
export const LAST_SECOND = [80];
export const WIN = [80, 60, 80, 60, 300];
export const MISS = [500];

/** How a phone vibrates when its screen goes from `before` to `after`, if it does. */
export function vibrationBetween(before: PlayerView, after: PlayerView) {
  if (after.round === null || after.isWaiting) {
    return null;
  }

  const { step, text } = after.round;
  const isNew = step !== before.round?.step || text !== before.round.text;

  if (isNew && step === 'question') {
    return START;
  }

  if (isNew && step === 'reveal') {
    return after.gain > 0 ? WIN : MISS;
  }

  return null;
}

/** When to vibrate for the last seconds of a countdown, in milliseconds from now. */
export const lastPulses = (timeLeft: number) =>
  LAST_SECONDS.map(second => timeLeft - second).filter(delay => delay > 0);
