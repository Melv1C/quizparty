import { use, useRef } from 'react';

import { splashOf } from '@/features/stage/lib/worlds/surface';

import { SetContext } from './set-context';

/** Read inside a frame, with the time of the scene: the seconds since `since` changed, or since the component appeared. */
export function useClock(since: string | number = '') {
  const beganRef = useRef<{ since: string | number; at: number }>(null);

  return (elapsed: number) => {
    if (beganRef.current?.since !== since) {
      beganRef.current = { since, at: elapsed };
    }

    return elapsed - beganRef.current.at;
  };
}

/** Read inside a frame: the seconds since what happens on the stage began. */
export const useStepClock = () => useClock(use(SetContext).step);

/** Read inside a frame: the seconds since something began to fall, from `fallsAt` seconds after the first tremor. -Infinity while nothing has trembled yet, and for what never falls. */
export function useFallClock(fallsAt: number | null) {
  const { step } = use(SetContext);
  const secondsAt = useStepClock();

  return (elapsed: number) => {
    const seconds = secondsAt(elapsed);

    return step === 'reveal' && fallsAt !== null ? seconds - fallsAt : -Infinity;
  };
}

/** Read inside a frame: how high what lies at the bottom of the world jumps, when things land in it. */
export function useSplash() {
  const { step, falls } = use(SetContext);
  const secondsAt = useStepClock();

  return (elapsed: number) => {
    const seconds = secondsAt(elapsed);

    return step === 'reveal' ? splashOf(seconds, falls) : 0;
  };
}
