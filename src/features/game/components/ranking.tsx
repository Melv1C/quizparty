import type { TvPlayer } from '@/features/game/lib/round-view';
import { ordinalOf } from '@/features/game/lib/wording';
import { cn } from '@/lib/utils';

export function Ranking({
  title,
  progress,
  players,
}: {
  title: string;
  progress?: string;
  players: TvPlayer[];
}) {
  return (
    <div className="w-full max-w-3xl rounded-3xl border-4 bg-card px-8 py-6 text-left shadow-block">
      {progress !== undefined && (
        <p className="text-center text-3xl font-semibold text-muted-foreground">{progress}</p>
      )}
      <h2 className="mb-4 text-center text-5xl font-display">{title}</h2>
      <ol aria-label="Classement">
        {players
          .toSorted((a, b) => a.place - b.place)
          .map(({ name, place, points, move }) => (
            <li key={name} className="flex items-baseline gap-3 py-1 text-3xl font-semibold">
              <span className="w-14 shrink-0 font-display">{ordinalOf(place)}</span>{' '}
              <span className="w-20 shrink-0">{move !== 0 && <Move places={move} />}</span>
              <span className="min-w-0 flex-1 truncate">{name}</span>{' '}
              <span className="shrink-0 tabular-nums">{points} points</span>
            </li>
          ))}
      </ol>
    </div>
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
