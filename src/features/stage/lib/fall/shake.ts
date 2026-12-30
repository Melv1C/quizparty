import { RUN_SECONDS } from '@/features/game/lib/steps/run';
import type { Part } from '@/features/stage/lib/part';

const trembleOf = (seconds: number) => {
  const waited = Math.max(0, seconds - RUN_SECONDS);

  return Math.sin(waited * 55) * Math.min(0.09, waited * 0.05);
};

/**
 * How far aside a tower is, `seconds` after the step began: it trembles more and more once everyone
 * has arrived, then shivers like all the others until it falls or proves safe, at `until`.
 */
export const quakeOf = (step: Part['step'], seconds: number, until: number) => {
  if (step === 'run') {
    return trembleOf(seconds);
  }

  return step === 'reveal' && seconds < until ? Math.sin(seconds * 55) * 0.05 : 0;
};
