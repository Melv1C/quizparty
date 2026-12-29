import type { RoundView } from '@/features/game/lib/round-view';
import type { PlayerView } from '@/features/game/lib/screen-view';
import { cn } from '@/lib/utils';

import { Choice } from './choice';

export type RoundWithChoices = Extract<RoundView, { type: 'choice' | 'bluff' }>;

const MAX_LARGE_CHOICES = 4;

/** What a player picks one answer from, once. */
export function Choices({
  player: { answer, bluff },
  round: { choices, isPaused },
  isCompact,
  canTap,
  onChoose,
}: {
  player: PlayerView;
  round: RoundWithChoices;
  /** To leave room for the stage */
  isCompact: boolean;
  canTap: boolean;
  onChoose: (index: number) => void;
}) {
  const isDense = isCompact || choices.length > MAX_LARGE_CHOICES;

  return (
    <fieldset disabled={isPaused || answer !== null} aria-label="Réponses" className="contents">
      <div
        className={cn(
          '@container',
          !isCompact && 'flex flex-1 flex-col lying:row-span-2 lying:h-full',
        )}
      >
        <div
          className={cn(
            'grid',
            isDense ? 'gap-1.5 @xs:grid-cols-2 @xs:gap-2' : 'flex-1 auto-rows-fr gap-3 short:gap-2',
            !canTap && 'pointer-events-none',
          )}
        >
          {choices.map((choice, index) => (
            <Choice
              key={choice}
              index={index}
              isCompact={isDense}
              isChosen={answer === index}
              isOwnLie={bluff?.ownLie === index}
              onChoose={() => {
                onChoose(index);
              }}
            >
              {choice}
            </Choice>
          ))}
        </div>
      </div>
    </fieldset>
  );
}
