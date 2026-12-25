import { useState } from 'react';

import { Button } from '@/components/ui/button';
import type { ClientMessage } from '@/features/game/lib/messages';
import type { PlayerView } from '@/features/game/lib/screen-view';

/** The captain's bar, in the top margin of their screen: opening the players pushes the screen down. */
export function CaptainControls({
  player: { round, kickable },
  onSend,
}: {
  player: PlayerView;
  onSend: (message: ClientMessage) => void;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const isPlaying = round !== null && round.step !== 'podium';

  return (
    <nav aria-label="Commandes du capitaine">
      <div className="flex h-16 items-center justify-center gap-2 px-3">
        {isPlaying && (
          <>
            <Button
              variant="secondary"
              onClick={() => {
                onSend({ type: round.isPaused ? 'resume' : 'pause' });
              }}
            >
              {round.isPaused ? 'Reprendre' : 'Pause'}
            </Button>
            <Button
              variant="secondary"
              disabled={round.isPaused}
              onClick={() => {
                onSend({ type: 'skip' });
              }}
            >
              Passer
            </Button>
          </>
        )}
        {kickable.length > 0 && (
          <Button
            variant="secondary"
            aria-expanded={isOpen}
            onClick={() => {
              setIsOpen(!isOpen);
            }}
          >
            Joueurs
          </Button>
        )}
      </div>
      {isOpen && (
        <ul
          aria-label="Joueurs"
          className="mx-auto flex max-h-64 max-w-sm flex-col gap-2 overflow-y-auto px-6 pb-4"
        >
          {kickable.map(name => (
            <KickablePlayer
              key={name}
              name={name}
              onKick={() => {
                onSend({ type: 'kick', name });
              }}
            />
          ))}
        </ul>
      )}
    </nav>
  );
}

function KickablePlayer({ name, onKick }: { name: string; onKick: () => void }) {
  const [isAsking, setIsAsking] = useState(false);

  return (
    <li className="flex min-h-10 items-center gap-2">
      <span className="min-w-0 flex-1 font-semibold wrap-break-word">
        {isAsking ? `Retirer ${name} ?` : name}
      </span>
      {isAsking && (
        <Button variant="destructive" onClick={onKick}>
          Oui, retirer
        </Button>
      )}
      <Button
        variant="outline"
        aria-label={isAsking ? undefined : `Retirer ${name}`}
        onClick={() => {
          setIsAsking(!isAsking);
        }}
      >
        {isAsking ? 'Annuler' : 'Retirer'}
      </Button>
    </li>
  );
}
