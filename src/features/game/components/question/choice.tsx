import { Check } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { letterOf } from '@/features/game/lib/wording';
import { CHOICE_PAINTS } from '@/lib/paint';
import { cn } from '@/lib/utils';

declare module 'react' {
  interface CSSProperties {
    '--paint'?: string | undefined;
  }
}

const LONG_WORD = /[\p{L}’]{11}/u;

/** A choice to tap. A narrow one cuts a long word where French does. */
export function Choice({
  index,
  isCompact,
  isChosen,
  isOwnLie = false,
  onChoose,
  children,
}: {
  index: number;
  isCompact: boolean;
  isChosen: boolean;
  /** Nobody can vote for the lie they wrote */
  isOwnLie?: boolean;
  onChoose: () => void;
  children: string;
}) {
  return (
    <Button
      size={isCompact ? 'choice-compact' : 'choice'}
      variant="platform"
      disabled={isOwnLie}
      aria-pressed={isChosen}
      style={{ '--paint': CHOICE_PAINTS[index % CHOICE_PAINTS.length] }}
      onClick={onChoose}
    >
      <span
        aria-hidden
        className={cn(
          'relative flex shrink-0 items-center justify-center rounded-lg bg-secondary font-display text-secondary-foreground',
          isCompact ? 'size-8 text-xl' : 'size-11 text-2xl',
        )}
      >
        {letterOf(index)}
        {isChosen && (
          <Check
            className={cn(
              'absolute rounded-full border-2 bg-success stroke-4 p-0.5',
              isCompact ? '-top-2.5 -right-2.5 size-5' : '-top-2 -right-2 size-6',
            )}
          />
        )}
      </span>
      <span
        className={cn(
          'min-w-0 flex-1 wrap-break-word',
          isCompact ? LONG_WORD.test(children) && 'hyphens-auto' : 'text-choice/tight',
        )}
      >
        {children}
        {isOwnLie && <span className="block text-sm font-medium">Ton mensonge</span>}
      </span>
    </Button>
  );
}
