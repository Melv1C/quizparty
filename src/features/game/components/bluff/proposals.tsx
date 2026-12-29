import type { RoundView } from '@/features/game/lib/round-view';
import { letterOf } from '@/features/game/lib/wording';
import { SITE_NAME } from '@/lib/site';
import { cn } from '@/lib/utils';

/** What the players of a bluff vote for, then who wrote each lie. */
export function Proposals({
  round: { choices, authors, rightAnswer },
  isUpClose = false,
}: {
  round: Extract<RoundView, { type: 'bluff' }>;
  /** On a remote page, beside the stage */
  isUpClose?: boolean;
}) {
  if (choices.length === 0) {
    return null;
  }

  return (
    <ol
      aria-label="Propositions"
      className={cn(
        'flex flex-wrap justify-center',
        isUpClose ? 'gap-1.5' : 'max-w-7xl gap-3 text-3xl',
      )}
    >
      {choices.map((choice, index) => {
        const isRight = index === rightAnswer;

        return (
          <li
            key={choice}
            className={cn(
              'rounded-2xl border-2 text-left font-semibold',
              isRight ? 'bg-success text-success-foreground' : 'bg-card text-card-foreground',
              isUpClose ? 'px-2.5 py-0.5' : 'px-5 py-2',
            )}
          >
            <span className="font-display">{letterOf(index)}</span> · {choice}{' '}
            {rightAnswer !== null && !isRight && (
              <span className={cn('block font-medium', isUpClose ? 'text-sm' : 'text-2xl')}>
                de {authors[index] ?? SITE_NAME}
              </span>
            )}
          </li>
        );
      })}
    </ol>
  );
}
