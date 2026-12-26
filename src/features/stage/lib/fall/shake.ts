import { RUN_TIME } from '@/features/game/lib/round-view';

/** The shaking of a platform after everyone has arrived: it grows until the first tremor. */
export const trembleOf = (seconds: number) => {
  const waited = Math.max(0, seconds - RUN_TIME / 1000);

  return Math.sin(waited * 55) * Math.min(0.09, waited * 0.05);
};

/** The shaking of what still stands while the others fall: all of it alike, so it says nothing. */
export const shiverOf = (seconds: number) => Math.sin(seconds * 55) * 0.05;
