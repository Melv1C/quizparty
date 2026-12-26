import { Pause, Play } from 'lucide-react';
import { useState, type ReactNode } from 'react';

import { Button } from '@/components/ui/button';
import type { ClientMessage } from '@/features/game/lib/messages';
import type { RoundView } from '@/features/game/lib/round-view';
import type { PlayerView } from '@/features/game/lib/screen-view';

/** The captain's bar, in the top margin of their screen: opening the players pushes the screen down. "Annuler" takes the place of "Arrêter", so a double tap there does nothing. */
export function CaptainControls({
  player: { round, kickable },
  onSend,
}: {
  player: PlayerView;
  onSend: (message: ClientMessage) => void;
}) {
  const [isOpen, setIsOpen] = useState(false);

  const playersButton = kickable.length > 0 && (
    <Button
      variant="secondary"
      aria-expanded={isOpen}
      onClick={() => {
        setIsOpen(!isOpen);
      }}
    >
      Joueurs
    </Button>
  );

  return (
    <nav aria-label="Commandes du capitaine">
      <div className="mx-auto flex h-16 max-w-sm items-center justify-center gap-2 px-3">
        {round === null ? (
          playersButton
        ) : (
          <GameControls round={round} onSend={onSend}>
            {playersButton}
          </GameControls>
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

function GameControls({
  round,
  children,
  onSend,
}: {
  round: RoundView;
  children: ReactNode;
  onSend: (message: ClientMessage) => void;
}) {
  const [isAsking, setIsAsking] = useState(false);

  if (isAsking) {
    return (
      <>
        <p className="flex-1 text-sm/tight font-semibold">Arrêter ? Les points repartent à zéro.</p>
        <Button
          variant="destructive"
          onClick={() => {
            onSend({ type: 'stop' });
          }}
        >
          Oui, arrêter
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
    );
  }

  return (
    <>
      {round.step !== 'podium' && (
        <>
          <Button
            size="icon"
            variant="secondary"
            aria-label={round.isPaused ? 'Reprendre' : 'Pause'}
            onClick={() => {
              onSend({ type: round.isPaused ? 'resume' : 'pause' });
            }}
          >
            {round.isPaused ? <Play aria-hidden /> : <Pause aria-hidden />}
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
      {children}
      <Button
        variant="secondary"
        className="ml-auto"
        onClick={() => {
          setIsAsking(true);
        }}
      >
        Arrêter
      </Button>
    </>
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
