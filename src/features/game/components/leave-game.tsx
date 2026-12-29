import { ArrowLeftRight, LogOut } from 'lucide-react';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import type { ClientMessage } from '@/features/game/lib/messages';
import type { PlayerView } from '@/features/game/lib/screen-view';
import { sharedScreen } from '@/features/game/lib/shared-screen';

const show = (button: HTMLElement | null) => {
  button?.scrollIntoView({ block: 'nearest' });
};

/** The player's way out, and to the other place, at the bottom of their screen. "Annuler" takes the place of "Quitter", so a double tap there does nothing. */
export function LeaveGame({
  player: { points, round, hasTv },
  isRemote,
  onSend,
}: {
  player: PlayerView;
  isRemote: boolean;
  onSend: (message: ClientMessage) => void;
}) {
  const [isAsking, setIsAsking] = useState(false);

  return (
    <footer className="mx-auto w-full max-w-md px-1.5 pb-safe-1 lying:w-auto lying:max-w-none lying:flex-1">
      <div className="flex min-h-14 flex-wrap items-center gap-x-2 lying:min-h-11">
        {isAsking ? (
          <>
            <Button
              key="ask"
              variant="ghost"
              onClick={() => {
                setIsAsking(false);
              }}
            >
              Annuler
            </Button>
            <p className="order-first w-full pt-2 text-center text-sm font-semibold">
              Quitter ?{points > 0 && round?.step !== 'podium' && ' Tu perds tes points.'}
            </p>
            <Button
              key="confirm"
              ref={show}
              variant="destructive"
              className="mr-2.5 ml-auto"
              onClick={() => {
                onSend({ type: 'leave' });
              }}
            >
              Oui, quitter
            </Button>
          </>
        ) : (
          <>
            <Button
              key="ask"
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
