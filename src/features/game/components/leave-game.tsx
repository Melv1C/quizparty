import { useState } from 'react';

import { Button } from '@/components/ui/button';
import type { ClientMessage } from '@/features/game/lib/messages';

/** The player's way out, in the bottom margin of their screen. The question takes the place of the button, so a double tap does nothing. */
export function LeaveGame({ onSend }: { onSend: (message: ClientMessage) => void }) {
  const [isAsking, setIsAsking] = useState(false);

  return (
    <footer className="relative z-10 -mt-16 flex h-16 items-center gap-2 px-3">
      {isAsking ? (
        <>
          <p className="px-1.5 text-sm font-semibold">Quitter ?</p>
          <Button
            variant="destructive"
            onClick={() => {
              onSend({ type: 'leave' });
            }}
          >
            Oui, quitter
          </Button>
          <Button
            variant="outline"
            onClick={() => {
              setIsAsking(false);
            }}
          >
            Annuler
          </Button>
        </>
      ) : (
        <Button
          variant="ghost"
          onClick={() => {
            setIsAsking(true);
          }}
        >
          Quitter
        </Button>
      )}
    </footer>
  );
}
