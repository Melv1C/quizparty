import { LAST_QUESTION_FACTOR } from '@/features/game/lib/points';
import { LINES_MOVE_AT } from '@/features/game/lib/ranking-lines';
import type { RoundView } from '@/features/game/lib/round-view';
import { cn } from '@/lib/utils';

declare module 'react' {
  interface CSSProperties {
    '--lines-move-at'?: string;
  }
}

/** What marks the last question, whose points count double. `className` gives its size and its place. */
export function DoubleBadge({ className }: { className: string }) {
  return (
    <strong
      className={cn(
        'flex shrink-0 -rotate-12 items-center justify-center rounded-full border-4 bg-destructive font-display text-destructive-foreground shadow-block duration-500 zoom-in-0 spin-in-90 motion-safe:animate-in',
        className,
      )}
    >
      ×{LAST_QUESTION_FACTOR}
    </strong>
  );
}

/** Under the ranking: the captain starts the next question, and the last one is announced as the lines move. */
export function NextQuestion({
  round: { position, total },
  isCaptain = false,
}: {
  round: RoundView;
  /** Whether the captain reads it: they have the button instead */
  isCaptain?: boolean;
}) {
  const wait = 'Le capitaine lance la prochaine question';

  if (position + 1 === total) {
    return (
      <div className="@container w-full max-w-4xl">
        <div
          className="mx-auto flex w-fit items-center gap-2 rounded-full border-4 bg-card py-2 pr-4 pl-2 text-card-foreground shadow-block delay-(--lines-move-at) duration-500 fill-mode-both fade-in slide-in-from-bottom-8 motion-safe:animate-in @2xl:gap-5 @2xl:pr-10 @2xl:pl-4"
          style={{ '--lines-move-at': `${LINES_MOVE_AT}ms` }}
        >
          <DoubleBadge className="size-10 border-2 text-lg @2xl:size-18 @2xl:border-4 @2xl:text-4xl" />
          <div>
            <p className="font-display @2xl:text-4xl">
              {'Prochaine question\u00A0: la\u00A0dernière\u00A0!'}
            </p>
            {!isCaptain && <p className="text-sm font-semibold @2xl:text-2xl">{wait}</p>}
          </div>
        </div>
      </div>
    );
  }

  return (
    !isCaptain && (
      <div className="@container w-full max-w-4xl">
        <p className="mx-auto w-fit rounded-3xl bg-card px-4 py-1 text-center font-semibold text-balance text-card-foreground @2xl:px-8 @2xl:py-2 @2xl:text-3xl">
          {wait}
        </p>
      </div>
    )
  );
}

/** How the last question made a player's points: "138 ×2 = 276". */
export function DoubledGain({ gain }: { gain: number }) {
  return (
    <p className="mt-2 flex items-center gap-2 text-3xl font-display tabular-nums">
      {gain / LAST_QUESTION_FACTOR} <DoubleBadge className="size-11 text-xl" /> = {gain}
    </p>
  );
}
