import { ArrowLeftRight, LogOut } from 'lucide-react';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import type { ClientMessage } from '@/features/game/lib/messages';
import { sharedScreen } from '@/features/game/lib/shared-screen';

/** The player's way out, and to the other place, at the bottom of their screen. The question takes the place of "Quitter", so a double tap there does nothing. */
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
    <footer className="mx-auto w-full max-w-md px-1.5 pb-safe-0">
      <div className="flex h-14 items-center gap-2">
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
              variant="ghost"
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
              <LogOut aria-hidden />
              Quitter
            </Button>
            <Button
              variant="ghost"
              className="ml-auto"
              onClick={() => {
                onSend({ type: 'place', isRemote: !isRemote });
              }}
            >
              <ArrowLeftRight aria-hidden />
              {isRemote ? `Je suis devant ${sharedScreen({ hasTv })}` : 'Je suis à distance'}
            </Button>
          </>
        )}
      </div>
    </footer>
  );
}
