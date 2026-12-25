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
    <div className="w-full max-w-4xl rounded-3xl border-4 bg-card px-8 py-6 text-left shadow-block">
      {progress !== undefined && (
        <p className="text-center text-3xl font-semibold text-muted-foreground">{progress}</p>
      )}
      <h2 className="mb-4 text-center text-5xl font-display">{title}</h2>
      <ol aria-label="Classement">
        {lines.map(({ player, place, points, shift, hasMoved }) => (
          <li
            key={player.name}
            className="flex translate-y-(--shift) items-baseline gap-3 bg-card py-1 text-3xl font-semibold transition-transform duration-600"
            style={{ '--shift': `${shift * 100}%` }}
          >
            <span className="w-14 shrink-0 font-display">
              <Moving shown={ordinalOf(place)} final={ordinalOf(player.place)} />
            </span>{' '}
            <span className={cn('w-20 shrink-0', !hasMoved && 'opacity-0')}>
              {player.move !== 0 && <Move places={player.move} />}
            </span>
            <span className="min-w-0 flex-1 truncate">{player.name}</span>{' '}
            {hasGains && (
              <span className="w-24 shrink-0 text-right font-display text-primary tabular-nums">
                {player.gain > 0 && `+${player.gain}`}
              </span>
            )}{' '}
            <span className="w-48 shrink-0 text-right whitespace-nowrap tabular-nums">
              <Moving shown={`${points} points`} final={`${player.points} points`} />
            </span>
          </li>
        ))}
      </ol>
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
        'inline-block rounded-full px-3 text-2xl font-display whitespace-nowrap tabular-nums',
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
