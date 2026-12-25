import { useEffect, useState } from 'react';

import { LINES_MOVE_AT, rankingLines } from '@/features/game/lib/ranking-lines';
import type { TvPlayer } from '@/features/game/lib/round-view';
import { ordinalOf } from '@/features/game/lib/wording';
import { cn } from '@/lib/utils';

declare module 'react' {
  interface CSSProperties {
    '--shift'?: string;
  }
}

const isCalm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

const useElapsed = (isMoving: boolean) => {
  const [elapsed, setElapsed] = useState(() => (isMoving && !isCalm() ? 0 : LINES_MOVE_AT));
  const isDone = elapsed >= LINES_MOVE_AT;

  useEffect(() => {
    if (isDone) {
      return;
    }

    const began = performance.now();
    let frame = 0;

    const tick = () => {
      setElapsed(performance.now() - began);

      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
    };
  }, [isDone]);

  return elapsed;
};

/** Everyone in order. With gains, it begins as it was before the question and moves to the new order. */
export function Ranking({
  title,
  progress,
  players,
  hasGains = false,
}: {
  title: string;
  progress?: string;
  players: TvPlayer[];
  hasGains?: boolean;
}) {
  const lines = rankingLines(players, useElapsed(hasGains));

  return (
    <div className="@container w-full max-w-4xl">
      <div className="rounded-3xl border-4 bg-card px-3 py-4 text-left shadow-block @2xl:px-8 @2xl:py-6">
        {progress !== undefined && (
          <p className="text-center font-semibold text-muted-foreground @2xl:text-3xl">
            {progress}
          </p>
        )}
        <h2 className="mb-2 text-center text-3xl font-display @2xl:mb-4 @2xl:text-5xl">{title}</h2>
        <ol aria-label="Classement">
          {lines.map(({ player, place, points, shift, hasMoved }) => (
            <li
              key={player.name}
              className="flex translate-y-(--shift) items-baseline gap-1.5 bg-card py-1 font-semibold transition-transform duration-600 @2xl:gap-3 @2xl:text-3xl"
              style={{ '--shift': `${shift * 100}%` }}
            >
              <span className="w-8 shrink-0 font-display @2xl:w-14">
                <Moving shown={ordinalOf(place)} final={ordinalOf(player.place)} />
              </span>{' '}
              <span className={cn('w-11 shrink-0 @2xl:w-20', !hasMoved && 'opacity-0')}>
                {player.move !== 0 && <Move places={player.move} />}
              </span>
              <span className="min-w-0 flex-1 truncate">{player.name}</span>{' '}
              {hasGains && (
                <span className="w-11 shrink-0 text-right font-display text-primary tabular-nums @2xl:w-24">
                  {player.gain > 0 && `+${player.gain} `}
                </span>
              )}
              <span className="w-23 shrink-0 text-right whitespace-nowrap tabular-nums @2xl:w-48">
                <Moving shown={`${points} points`} final={`${player.points} points`} />
              </span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

function Moving({ shown, final }: { shown: string; final: string }) {
  return shown === final ? (
    final
  ) : (
    <>
      <span className="sr-only">{final}</span>
      <span aria-hidden>{shown}</span>
    </>
  );
}

function Move({ places }: { places: number }) {
  return (
    <span
      className={cn(
        'inline-block rounded-full px-1.5 text-sm font-display whitespace-nowrap tabular-nums @2xl:px-3 @2xl:text-2xl',
        places > 0
          ? 'bg-success text-success-foreground'
          : 'bg-destructive text-destructive-foreground',
      )}
    >
      <span aria-hidden>{places > 0 ? '▲' : '▼'}</span>
      <span className="sr-only">{places > 0 ? 'monte de' : 'descend de'}</span>{' '}
      {Math.abs(places)}{' '}
    </span>
  );
}
