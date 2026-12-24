import type { TvPlayer } from '@/features/game/lib/round-view';
import { ordinalOf } from '@/features/game/lib/wording';

/** Everyone's place and points on the TV, with the places won or lost. */
export function Ranking({ title, players }: { title: string; players: TvPlayer[] }) {
  return (
    <div className="w-full max-w-3xl rounded-3xl border-4 bg-card px-8 py-6 text-left shadow-block">
      <h2 className="mb-4 text-center text-5xl font-display">{title}</h2>
      <ol aria-label="Classement">
        {players
          .toSorted((a, b) => a.place - b.place)
          .map(({ name, place, points, move }) => (
            <li
              key={name}
              className="flex items-baseline gap-3 py-1 text-2xl font-semibold 2xl:text-3xl"
            >
              <span className="w-14 shrink-0 font-display">{ordinalOf(place)}</span>{' '}
              <span className="min-w-0 flex-1 truncate">{name}</span>{' '}
              {move !== 0 && <Move places={move} />}
              <span className="shrink-0 tabular-nums">{points} points</span>
            </li>
          ))}
      </ol>
    </div>
  );
}

function Move({ places }: { places: number }) {
  return (
    <span className="shrink-0 text-muted-foreground tabular-nums">
      <span aria-hidden>{places > 0 ? '▲' : '▼'}</span>
      <span className="sr-only">{places > 0 ? 'monte de' : 'descend de'}</span>{' '}
      {Math.abs(places)}{' '}
    </span>
  );
}
