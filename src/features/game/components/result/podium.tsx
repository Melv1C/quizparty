import type { ReactNode } from 'react';

import { CharacterDrawing } from '@/features/character/components/drawings';
import { pointsOf } from '@/features/game/lib/number';
import { LINES_MOVE_AT } from '@/features/game/lib/ranking-lines';
import type { PlayerView } from '@/features/game/lib/screen-view';
import { sharedScreen } from '@/features/game/lib/shared-screen';
import { ordinalOf } from '@/features/game/lib/wording';
import { WINNER_TOLD_AT } from '@/features/stage/lib/podium';
import { cn } from '@/lib/utils';

import { ReactingCharacter } from './reacting-character';
import { titleOnPodium, titleOnRanking } from './titles';
import { useIsPast } from './use-is-past';

const STEPS = ['h-24 short:h-14 bg-gold', 'h-18 short:h-12 bg-silver', 'h-14 short:h-10 bg-bronze'];

function OnStep({ player, mood }: { player: PlayerView; mood: 'happy' | 'calm' }) {
  const step = player.points > 0 ? STEPS[player.place - 1] : undefined;

  return (
    <div className="flex flex-col items-center">
      <ReactingCharacter player={player} mood={mood} className="relative z-10 h-32 short:h-24" />
      {step === undefined ? (
        <svg aria-hidden viewBox="0 0 10 2" className="-mt-2 w-24 fill-border/30">
          <ellipse cx="5" cy="1" rx="5" ry="1" />
        </svg>
      ) : (
        <div
          aria-hidden
          className={cn(
            '-mt-2 flex w-40 items-center justify-center rounded-t-2xl border-3 text-3xl font-display text-card-foreground',
            step,
          )}
        >
          {ordinalOf(player.place)}
        </div>
      )}
    </div>
  );
}

/** The end of the game, once the stage has shown the winner. */
export function Podium({
  player,
  isCompact,
  children,
}: {
  player: PlayerView;
  isCompact: boolean;
  children: ReactNode;
}) {
  const { place, points, canReact } = player;
  const hasWon = place === 1 && points > 0;
  const mood = place <= 3 && points > 0 ? 'happy' : 'calm';

  if (!useIsPast(canReact ? 0 : WINNER_TOLD_AT)) {
    return (
      <div
        className={cn(
          'text-center lying:translate-x-1/2',
          !isCompact && 'portrait:translate-y-1/2',
        )}
      >
        <CharacterDrawing
          look={player.look}
          className="mx-auto mb-5 h-52 motion-safe:animate-run short:h-24"
        />
        <h1 className="text-4xl/none font-display">{'Et\u00A0le\u00A0gagnant est…'}</h1>
        {!isCompact && (
          <p className="mt-3 text-lg font-medium text-muted-foreground">
            Regarde {sharedScreen(player)} !
          </p>
        )}
      </div>
    );
  }

  const title = (
    <div>
      <h1 className="text-4xl/none font-display">{titleOnPodium(player)}</h1>
      <p className="mt-2 text-lg font-medium">Tu as {pointsOf(points)}.</p>
    </div>
  );

  return (
    <div className="relative">
      {hasWon && (
        <div
          aria-hidden
          className={cn(
            'pointer-events-none absolute -z-10 -translate-1/2',
            isCompact ? 'top-12 left-10 size-120' : 'top-1/2 left-1/2 size-160',
          )}
        >
          <div className="size-full bg-rays opacity-20 motion-safe:animate-rays" />
        </div>
      )}
      <div className="flex flex-col gap-4 duration-500 zoom-in-90 fade-in motion-safe:animate-in">
        {isCompact ? (
          <div className="flex items-center gap-5">
            <ReactingCharacter player={player} mood={mood} className="h-24" />
            {title}
          </div>
        ) : (
          <div className="flex flex-col items-center gap-3 text-center">
            {title}
            <OnStep player={player} mood={mood} />
          </div>
        )}
        {children}
      </div>
    </div>
  );
}

/** In front of the TV: the result, until the lines of its ranking move, then the place. */
export function Standing({
  player,
  isRanking,
  children,
}: {
  player: PlayerView;
  isRanking: boolean;
  children: ReactNode;
}) {
  const { place, points } = player;

  if (!useIsPast(isRanking ? LINES_MOVE_AT : null)) {
    return <>{children}</>;
  }

  return (
    <div className="flex flex-col items-center gap-2 text-center duration-300 zoom-in-90 motion-safe:animate-in">
      <div>
        <h1 className="text-4xl/none font-display">{titleOnRanking(player)}</h1>
        <p className="mt-2 text-lg font-medium text-muted-foreground">Tu as {pointsOf(points)}.</p>
      </div>
      <OnStep player={player} mood={place === 1 && points > 0 ? 'happy' : 'calm'} />
    </div>
  );
}
