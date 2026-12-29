import {
  CakeSlice,
  Dices,
  Flame,
  Play,
  Rocket,
  Skull,
  Snowflake,
  ToyBrick,
  TreePalm,
  type LucideIcon,
} from 'lucide-react';
import { useState } from 'react';

import { Panel } from '@/components/panel';
import { Button } from '@/components/ui/button';
import { LENGTHS, type Length } from '@/features/game/lib/limits';
import type { ClientMessage } from '@/features/game/lib/messages';
import type { PlayerView } from '@/features/game/lib/screen-view';
import { WORLD_CHOICES, type WorldChoice } from '@/features/game/lib/worlds';
import { cn } from '@/lib/utils';

import { AdvancedOptions } from './options/advanced-options';

const WORLD_OPTIONS: Record<WorldChoice, { name: string; Icon: LucideIcon }> = {
  surprise: { name: 'Surprise', Icon: Dices },
  'toy-box': { name: 'Coffre à jouets', Icon: ToyBrick },
  volcano: { name: 'Volcan', Icon: Flame },
  jungle: { name: 'Jungle', Icon: TreePalm },
  snack: { name: 'Goûter géant', Icon: CakeSlice },
  ice: { name: 'Banquise', Icon: Snowflake },
  pirates: { name: 'Pirates', Icon: Skull },
  space: { name: 'Espace', Icon: Rocket },
};

/** The settings of the next game, and the button to start it. */
export function StartForm({
  player: { canStart, pickedWorld, settings, lengths, round },
  isSticky = false,
  onSend,
}: {
  player: PlayerView;
  /** Keeps the button in reach at the bottom of the screen */
  isSticky?: boolean;
  onSend: (message: ClientMessage) => void;
}) {
  const [picked, setPicked] = useState<Length>(
    () => LENGTHS.find(option => option === round?.total) ?? 15,
  );

  const length = lengths.includes(picked) ? picked : lengths.at(-1);

  const missing =
    length === undefined ? 'Ajoute un thème ou un type' : 'Il faut être au moins deux';

  return (
    <>
      <Panel className="flex flex-col gap-5 p-4">
        <fieldset>
          <legend className="mb-2 font-semibold">Nombre de questions</legend>
          <div className="grid grid-cols-3 gap-2">
            {LENGTHS.map(option => (
              <Button
                key={option}
                size="lg"
                variant="option"
                disabled={!lengths.includes(option)}
                aria-pressed={option === length}
                onClick={() => {
                  setPicked(option);
                }}
              >
                {option}
              </Button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="mb-2 font-semibold">Monde : {WORLD_OPTIONS[pickedWorld].name}</legend>
          <div className="grid grid-cols-4 gap-2">
            {WORLD_CHOICES.map(world => {
              const { name, Icon } = WORLD_OPTIONS[world];

              return (
                <Button
                  key={world}
                  size="world"
                  variant="option"
                  aria-pressed={world === pickedWorld}
                  onClick={() => {
                    onSend({ type: 'world', world });
                  }}
                >
                  <Icon aria-hidden className="size-6" />
                  {name}
                </Button>
              );
            })}
          </div>
        </fieldset>
        {settings !== null && (
          <AdvancedOptions settings={settings} lengths={lengths} onSend={onSend} />
        )}
      </Panel>
      <div
        className={cn(
          isSticky &&
            'sticky bottom-0 z-10 -mx-4 border-t-3 bg-background px-4 pt-3 pb-safe-4 lying:mx-0 lying:px-0 lying:pt-2 lying:pb-safe-2',
        )}
      >
        <Button
          size="start"
          disabled={!canStart || length === undefined}
          onClick={() => {
            if (length !== undefined) {
              onSend({ type: 'start', length });
            }
          }}
        >
          <span className="flex items-center gap-2">
            <Play aria-hidden className="size-5 fill-current" />
            Lancer la partie
          </span>{' '}
          <span className="text-sm font-semibold">
            {canStart && length !== undefined
              ? `${length} questions · ${WORLD_OPTIONS[pickedWorld].name}`
              : missing}
          </span>
        </Button>
      </div>
    </>
  );
}
