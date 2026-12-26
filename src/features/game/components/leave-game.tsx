import { useState } from 'react';

import { Button } from '@/components/ui/button';
import type { ClientMessage } from '@/features/game/lib/messages';
import { sharedScreen } from '@/features/game/lib/shared-screen';

/** The player's way out, and to the other place, in the bottom margin of their screen. The question takes the place of "Quitter", so a double tap there does nothing. */
export function LeaveGame({
  hasTv,
  isRemote,
  onSend,
}: {
  hasTv: boolean;
  isRemote: boolean;
  onSend: (message: ClientMessage) => void;
}) {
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
        <>
          <Button
            variant="ghost"
            onClick={() => {
              setIsAsking(true);
            }}
          >
            Quitter
          </Button>
          <Button
            variant="ghost"
            className="ml-auto"
            onClick={() => {
              onSend({ type: 'place', isRemote: !isRemote });
            }}
          >
            {isRemote ? `Je suis devant ${sharedScreen({ hasTv })}` : 'Je suis à distance'}
          </Button>
        </>
      )}
    </footer>
  );
}
