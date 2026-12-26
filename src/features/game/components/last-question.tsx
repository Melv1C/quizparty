import { LAST_QUESTION_FACTOR, type RoundView } from '@/features/game/lib/round-view';
import { cn } from '@/lib/utils';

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

/** Under the ranking before the last question, once the lines have moved. */
export function NextIsLast({ round: { position, total } }: { round: RoundView }) {
  return (
    position + 1 === total && (
      <div className="@container w-full max-w-4xl">
        <p className="mx-auto flex w-fit animate-in items-center gap-2 rounded-full border-4 bg-card py-2 pr-4 pl-2 font-display text-card-foreground shadow-block delay-1500 duration-500 fill-mode-both fade-in slide-in-from-bottom-8 @2xl:gap-5 @2xl:pr-10 @2xl:pl-4 @2xl:text-4xl">
          <DoubleBadge className="size-10 border-2 text-lg @2xl:size-18 @2xl:border-4 @2xl:text-4xl" />
          Prochaine question : la dernière !
        </p>
      </div>
    )
  );
}

/** Under the ranking, which stays until the captain goes on. */
export function CaptainGoesOn() {
  return (
    <div className="@container w-full max-w-4xl">
      <p className="mx-auto w-fit rounded-full bg-card px-4 py-1 font-semibold text-card-foreground @2xl:px-8 @2xl:py-2 @2xl:text-3xl">
        Le capitaine lance la prochaine question
      </p>
    </div>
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
