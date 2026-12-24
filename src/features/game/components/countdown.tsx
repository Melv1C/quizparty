import { useEffect, useState } from 'react';

const secondsIn = (time: number) => Math.max(0, Math.ceil(time / 1000));

/** The seconds left, counted down from the last time the server gave. */
export function Countdown({ timeLeft }: { timeLeft: number }) {
  const [seconds, setSeconds] = useState(() => secondsIn(timeLeft));

  useEffect(() => {
    const end = performance.now() + timeLeft;

    const ticking = setInterval(() => {
      setSeconds(secondsIn(end - performance.now()));
    }, 100);

    return () => {
      clearInterval(ticking);
    };
  }, [timeLeft]);

  return (
    <span role="timer" aria-label="Temps restant" className="font-display tabular-nums">
      {seconds}
    </span>
  );
}
