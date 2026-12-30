import { letterOf } from '@/features/game/lib/answer-wording';
import { authorOf } from '@/features/game/lib/bluff/lies';
import type { RoundOf, TvPlayer } from '@/features/game/lib/round-view';
import { useIsPast } from '@/features/game/lib/use-is-past';
import { lieOrder } from '@/features/stage/lib/fall/order';
import { choicePaint } from '@/lib/paint';
import { cn } from '@/lib/utils';

/** What the players of a bluff voted for, beside the stage of a remote page, which is too small to read them. Each lie is signed as its block falls. */
export function Proposals({ players, round }: { players: TvPlayer[]; round: RoundOf<'bluff'> }) {
  const { step, choices, rightAnswer } = round;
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
              style={{ '--paint': choicePaint(index) }}
            >
              {letterOf(index)}
            </span>
            <span className="min-w-0 text-sm/tight font-semibold tracking-tighter wrap-break-word flat:text-xs/tight">
              {choice}
              {!isTold && step !== 'run' && (
                <Author
                  name={authorOf(round, index)}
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
