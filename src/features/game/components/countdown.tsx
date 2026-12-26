import { Pause } from 'lucide-react';
import { useEffect, useState } from 'react';

import { COUNTDOWNS } from '@/features/game/lib/answer';
import type { RoundView } from '@/features/game/lib/round-view';
import { cn } from '@/lib/utils';

declare module 'react' {
  interface CSSProperties {
    '--time-left'?: string;
    '--spent'?: number;
  }
}

const HURRY_AT_SECONDS = 5;

const secondsIn = (time: number) => Math.max(0, Math.ceil(time / 1000));

/** A dial that empties, with the seconds left: counted down from the last time the server gave, and replaced by the sign of a pause. `className` gives its size and its place. */
export function Countdown({
  round: { type, timeLeft, isPaused },
  className,
}: {
  round: RoundView;
  className: string;
}) {
  const [ticking, setTicking] = useState(() => secondsIn(timeLeft));

  useEffect(() => {
    if (isPaused) {
      return;
    }

    const end = performance.now() + timeLeft;

    const interval = setInterval(() => {
      setTicking(secondsIn(end - performance.now()));
    }, 100);

    return () => {
      clearInterval(interval);
    };
  }, [timeLeft, isPaused]);

  const seconds = isPaused ? secondsIn(timeLeft) : ticking;
  const isHurried = seconds <= HURRY_AT_SECONDS;

  return (
    <div
      role="timer"
      aria-label="Temps restant"
      className={cn(
        'flex shrink-0 items-center justify-center rounded-full bg-card font-display text-card-foreground tabular-nums',
        isHurried && !isPaused && 'motion-safe:animate-hurry',
        className,
      )}
    >
      <svg aria-hidden viewBox="0 0 100 100" className="absolute inset-0 -rotate-90 fill-none">
        <circle cx={50} cy={50} r={43} strokeWidth={14} className="stroke-border" />
        <circle cx={50} cy={50} r={43} strokeWidth={7} className="stroke-secondary" />
        <circle
          key={timeLeft}
          cx={50}
          cy={50}
          r={43}
          strokeWidth={7}
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset="var(--spent)"
          className={cn(
            isHurried ? 'stroke-hurry' : 'stroke-primary',
            !isPaused && 'animate-drain',
          )}
          style={{
            '--time-left': `${timeLeft}ms`,
            '--spent': 1 - Math.min(1, timeLeft / COUNTDOWNS[type]),
          }}
        />
      </svg>
      {isPaused ? (
        <>
          <Pause aria-hidden className="size-1/2 fill-current" />
          <span className="sr-only">{seconds}</span>
        </>
      ) : (
        seconds
      )}
    </div>
  );
}
