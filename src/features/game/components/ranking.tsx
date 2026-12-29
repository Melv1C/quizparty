import { useEffect, useState } from 'react';

import { Panel } from '@/components/panel';
import { HeadDrawing } from '@/features/character/components/drawings';
import { LINES_MOVE_AT, rankingLines } from '@/features/game/lib/ranking-lines';
import type { TvPlayer } from '@/features/game/lib/round-view';
import { ordinalOf } from '@/features/game/lib/wording';
import { cn } from '@/lib/utils';

import { titleOnRanking } from './result/titles';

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
  mine,
  hasGains = false,
}: {
  title: string;
  progress?: string;
  players: TvPlayer[];
  /** The player whose screen this is: without one, the winners stand out once the game is over */
  mine?: string;
  hasGains?: boolean;
}) {
  const elapsed = useElapsed(hasGains);
  const lines = rankingLines(players, elapsed);
  const me = players.find(({ name, isWaiting }) => name === mine && !isWaiting);

  const hasPoints = players.some(({ points }) => points > 0);

  const hasOrder =
    hasPoints && (!hasGains || lines.some(({ place, hasMoved }) => hasMoved || place > 1));

  const hasMoves = players.some(({ move }) => move !== 0);

  return (
    <div className="@container w-full max-w-4xl">
      <Panel className="px-2 py-3 text-left @2xl:border-4 @2xl:p-6">
        {progress !== undefined && (
          <p className="text-center font-semibold text-muted-foreground @2xl:text-3xl">
            {progress}
          </p>
        )}
        <h2 className="mb-2 text-center text-3xl font-display @2xl:mb-4 @2xl:text-5xl">
          {hasGains && me !== undefined && elapsed >= LINES_MOVE_AT ? titleOnRanking(me) : title}
        </h2>
        <ol aria-label="Classement">
          {lines.map(({ player, place, points, shift, hasMoved }) => (
            <li
              key={player.name}
              className={cn(
                'flex translate-y-(--shift) items-center gap-1.5 rounded-xl px-2 py-1 font-semibold transition-transform duration-600 @sm:py-1.5 @sm:text-lg @2xl:gap-3 @2xl:py-1.5 @2xl:text-3xl',
                player.name === mine ||
                  (mine === undefined && !hasGains && player.place === 1 && player.points > 0)
                  ? 'bg-sun'
                  : 'bg-card',
              )}
              style={{ '--shift': `${shift * 100}%` }}
            >
              <span
                className={cn(
                  'w-8 shrink-0 font-display @2xl:w-14',
                  !hasOrder && 'opacity-0',
                  !hasPoints && 'sr-only',
                )}
              >
                <Moving shown={ordinalOf(place)} final={ordinalOf(player.place)} />
              </span>{' '}
              {hasMoves && (
                <span className={cn('w-10 shrink-0 @2xl:w-20', !hasMoved && 'opacity-0')}>
                  {player.move !== 0 && <Move places={player.move} />}
                </span>
              )}
              <HeadDrawing
                look={player.look}
                className={cn('size-7 @2xl:size-12', hasMoves && '@max-sm:hidden')}
              />
              <span className="min-w-0 flex-1 truncate">{player.name}</span>{' '}
              {hasGains && (
                <span
                  className={cn(
                    'w-12 shrink-0 text-right font-display tabular-nums @2xl:w-24',
                    player.name !== mine && 'text-primary',
                  )}
                >
                  {player.gain > 0 && `+${player.gain} `}
                </span>
              )}
              <span className="w-12 shrink-0 text-right font-display tabular-nums @2xl:w-24">
                <Moving shown={String(points)} final={String(player.points)} />
                <span className="sr-only"> points</span>
              </span>
            </li>
          ))}
        </ol>
      </Panel>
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
