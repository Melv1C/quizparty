import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { LENGTHS, type Length } from '@/features/game/lib/limits';
import type { ClientMessage } from '@/features/game/lib/messages';
import type { PlayerView } from '@/features/game/lib/screen-view';
import { WORLD_CHOICES, type WorldChoice } from '@/features/game/lib/worlds';

const WORLD_NAMES: Record<WorldChoice, string> = {
  surprise: 'Surprise',
  'toy-box': 'Coffre à jouets',
  volcano: 'Volcan',
  jungle: 'Jungle',
  snack: 'Goûter géant',
  ice: 'Banquise',
  pirates: 'Pirates',
};

export function StartForm({
  action,
  player: { canStart, pickedWorld },
  onSend,
}: {
  action: string;
  player: PlayerView;
  onSend: (message: ClientMessage) => void;
}) {
  const [length, setLength] = useState<Length>(15);

  return (
    <div className="flex flex-col gap-6">
      <fieldset>
        <legend className="mx-auto mb-3 font-semibold">Nombre de questions</legend>
        <div className="flex justify-center gap-3">
          {LENGTHS.map(option => (
            <Button
              key={option}
              size="lg"
              variant={option === length ? 'default' : 'outline'}
              aria-pressed={option === length}
              onClick={() => {
                setLength(option);
              }}
            >
              {option}
            </Button>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="mx-auto mb-3 font-semibold">Monde</legend>
        <div className="flex flex-wrap justify-center gap-3">
          {WORLD_CHOICES.map(world => (
            <Button
              key={world}
              size="lg"
              variant={world === pickedWorld ? 'default' : 'outline'}
              aria-pressed={world === pickedWorld}
              onClick={() => {
                onSend({ type: 'world', world });
              }}
            >
              {WORLD_NAMES[world]}
            </Button>
          ))}
        </div>
      </fieldset>
      <Button
        size="lg"
        disabled={!canStart}
        onClick={() => {
          onSend({ type: 'start', length });
        }}
      >
        {action}
      </Button>
    </div>
  );
}
