import { useRef } from 'react';

/** Read inside a frame, with the time of the scene: the seconds since `step` began. */
export function useStepClock(step: string) {
  const beganRef = useRef({ step: '', at: 0 });

  return (elapsed: number) => {
    if (beganRef.current.step !== step) {
      beganRef.current = { step, at: elapsed };
    }

    return elapsed - beganRef.current.at;
  };
}
