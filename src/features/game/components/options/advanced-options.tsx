import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import type { ClientMessage } from '@/features/game/lib/messages';
import {
  DEFAULT_SETTINGS,
  PACES,
  type Pace,
  type Settings,
} from '@/features/game/lib/options/settings';
import { cn } from '@/lib/utils';

const PACE_NAMES: Record<Pace, string> = {
  fast: 'Rapide',
  normal: 'Normal',
  relaxed: 'Détendu',
};

const show = (options: HTMLElement | null) => {
  options?.scrollIntoView({ block: 'nearest' });
};

/** The settings that most games leave alone, in a block to open. While it is folded, it tells what the captain changed. */
export function AdvancedOptions({
  settings: { pace },
  onSend,
}: {
  settings: Settings;
  onSend: (message: ClientMessage) => void;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="-mx-3 -mb-1">
      <Button
        size="fold"
        variant="ghost"
        aria-expanded={isOpen}
        onClick={() => {
          setIsOpen(!isOpen);
        }}
      >
        Options avancées{' '}
        <span className="ml-auto text-sm">
          {!isOpen && pace !== DEFAULT_SETTINGS.pace && PACE_NAMES[pace]}
        </span>
        <ChevronDown aria-hidden className={cn(isOpen && 'rotate-180')} />
      </Button>
      {isOpen && (
        <fieldset ref={show} className="mt-3 px-3 pb-1">
          <legend className="mb-2 font-semibold">Temps de réponse</legend>
          <div className="grid grid-cols-3 gap-2">
            {PACES.map(option => (
              <Button
                key={option}
                variant="option"
                aria-pressed={option === pace}
                onClick={() => {
                  onSend({ type: 'settings', change: { pace: option } });
                }}
              >
                {PACE_NAMES[option]}
              </Button>
            ))}
          </div>
        </fieldset>
      )}
    </div>
  );
}
