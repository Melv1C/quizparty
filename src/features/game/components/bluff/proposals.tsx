import { useIsPast } from '@/features/game/components/result/use-is-past';
import type { RoundView, TvPlayer } from '@/features/game/lib/round-view';
import { letterOf } from '@/features/game/lib/wording';
import { lieOrder } from '@/features/stage/lib/fall/order';
import { CHOICE_PAINTS } from '@/lib/paint';
import { SITE_NAME } from '@/lib/site';
import { cn } from '@/lib/utils';

type Bluff = Extract<RoundView, { type: 'bluff' }>;

/** What the players of a bluff voted for, beside the stage of a remote page, which is too small to read them. Each lie is signed as its block falls. */
export function Proposals({ players, round }: { players: TvPlayer[]; round: Bluff }) {
  const { step, choices, authors, rightAnswer } = round;
  const { falls } = lieOrder(players, round);

  return (
    <ol aria-label="Propositions" className="grid grid-cols-2 gap-1.5 text-left flat:gap-1">
      {choices.map((choice, index) => {
        const isTold = step === 'reveal' && index === rightAnswer;
        const fallsAt = step === 'fall' ? (falls.get(index) ?? 0) : 0;

        return (
          <li
            key={choice}
            className={cn(
              'flex min-h-11 items-center gap-1.5 rounded-xl border-2 px-1.5 py-1 flat:min-h-9 flat:py-0.5',
              isTold ? 'bg-success text-success-foreground' : 'bg-card text-card-foreground',
            )}
          >
            <span
              className="flex size-6 shrink-0 items-center justify-center rounded-md border-2 bg-(--paint) text-sm font-display text-card-foreground"
              style={{ '--paint': CHOICE_PAINTS[index % CHOICE_PAINTS.length] }}
            >
              {letterOf(index)}
            </span>
            <span className="min-w-0 text-sm/tight font-semibold tracking-tighter wrap-break-word flat:text-xs/tight">
              {choice}
              {!isTold && step !== 'run' && (
                <Author
                  name={authors[index] ?? SITE_NAME}
                  delay={index === rightAnswer ? null : fallsAt * 1000}
                />
              )}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

function Author({ name, delay }: { name: string; delay: number | null }) {
  const isTold = useIsPast(delay);

  return (
    <span className="block h-4 truncate text-xs font-bold flat:sr-only">
      {isTold && ` par ${name}`}
    </span>
  );
}
