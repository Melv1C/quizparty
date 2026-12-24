import { useEffect, useState } from 'react';

const secondsIn = (time: number) => Math.max(0, Math.ceil(time / 1000));

/** The seconds left, counted down from the last time the server gave, except during a pause. */
export function Countdown({ timeLeft, isPaused }: { timeLeft: number; isPaused: boolean }) {
  const [seconds, setSeconds] = useState(() => secondsIn(timeLeft));

  useEffect(() => {
    if (isPaused) {
      return;
    }

    const end = performance.now() + timeLeft;

    const ticking = setInterval(() => {
      setSeconds(secondsIn(end - performance.now()));
    }, 100);

    return () => {
      clearInterval(ticking);
    };
  }, [timeLeft, isPaused]);

  return (
    <span role="timer" aria-label="Temps restant" className="font-display tabular-nums">
      {isPaused ? secondsIn(timeLeft) : seconds}
    </span>
  );
}
