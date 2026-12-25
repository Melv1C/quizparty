import {
  CakeSlice,
  Dices,
  Flame,
  Skull,
  Snowflake,
  ToyBrick,
  TreePalm,
  type LucideIcon,
} from 'lucide-react';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { LENGTHS, type Length } from '@/features/game/lib/limits';
import type { ClientMessage } from '@/features/game/lib/messages';
import type { PlayerView } from '@/features/game/lib/screen-view';
import { WORLD_CHOICES, type WorldChoice } from '@/features/game/lib/worlds';

const WORLD_OPTIONS: Record<WorldChoice, { name: string; Icon: LucideIcon }> = {
  surprise: { name: 'Surprise', Icon: Dices },
  'toy-box': { name: 'Coffre à jouets', Icon: ToyBrick },
  volcano: { name: 'Volcan', Icon: Flame },
  jungle: { name: 'Jungle', Icon: TreePalm },
  snack: { name: 'Goûter géant', Icon: CakeSlice },
  ice: { name: 'Banquise', Icon: Snowflake },
  pirates: { name: 'Pirates', Icon: Skull },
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
        <legend className="mx-auto mb-2 font-semibold">
          Monde : {WORLD_OPTIONS[pickedWorld].name}
        </legend>
        <div className="grid grid-cols-4 gap-2">
          {WORLD_CHOICES.map(world => {
            const { name, Icon } = WORLD_OPTIONS[world];

            return (
              <Button
                key={world}
                size="swatch"
                variant="swatch"
                aria-label={name}
                aria-pressed={world === pickedWorld}
                onClick={() => {
                  onSend({ type: 'world', world });
                }}
              >
                <Icon aria-hidden className="size-7" />
              </Button>
            );
          })}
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
