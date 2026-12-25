import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { LENGTHS, type Length } from '@/features/game/lib/limits';
import type { ClientMessage } from '@/features/game/lib/messages';

export function StartForm({
  action,
  canStart,
  onSend,
}: {
  action: string;
  canStart: boolean;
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
