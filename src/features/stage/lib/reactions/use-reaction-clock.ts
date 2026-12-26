import { useRef } from 'react';

/** Read inside a frame, with the time of the scene: the seconds since a reaction of `time` milliseconds began, even for a screen that came in the middle. */
export function useReactionClock(
  reaction: { beganAt: number; timeLeft: number } | null,
  time: number,
) {
  const beganRef = useRef({ beganAt: 0, at: 0 });

  return (elapsed: number) => {
    if (reaction !== null && beganRef.current.beganAt !== reaction.beganAt) {
      beganRef.current = {
        beganAt: reaction.beganAt,
        at: elapsed - (time - reaction.timeLeft) / 1000,
      };
    }

    return elapsed - beganRef.current.at;
  };
}
