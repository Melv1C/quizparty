import { Check, Lock, X } from 'lucide-react';

import { Button } from '@/components/ui/button';
import type { Option } from '@/features/game/lib/options/themes-and-types';
import { cn } from '@/lib/utils';

/** Options to keep or to cross out, each on its own. */
export function Switches<Name extends Option>({
  options,
  names,
  off,
  isLocked = false,
  className,
  onSwitch,
}: {
  options: readonly Name[];
  /** When they differ from the options */
  names?: Record<Name, string>;
  off: Option[];
  /** The options that are on cannot be turned off */
  isLocked?: boolean;
  className?: string;
  onSwitch: (option: Name) => void;
}) {
  const OnIcon = isLocked ? Lock : Check;

  return (
    <div className={cn('flex flex-wrap gap-2', className)}>
      {options.map(option => {
        const isOn = !off.includes(option);

        return (
          <Button
            key={option}
            size="theme"
            variant="switch"
            disabled={isLocked && isOn}
            aria-pressed={isOn}
            onClick={() => {
              onSwitch(option);
            }}
          >
            {isOn ? <OnIcon aria-hidden /> : <X aria-hidden />}
            {names?.[option] ?? option}
          </Button>
        );
      })}
    </div>
  );
}
