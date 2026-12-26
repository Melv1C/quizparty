import { Crown, Pause, Play } from 'lucide-react';
import { useState, type ReactNode } from 'react';

import { Panel } from '@/components/panel';
import { Button } from '@/components/ui/button';
import type { ClientMessage } from '@/features/game/lib/messages';
import type { RoundView } from '@/features/game/lib/round-view';
import type { PlayerView } from '@/features/game/lib/screen-view';

/** The captain's bar, at the top of their screen: opening the players pushes the screen down. "Annuler" takes the place of "Arrêter", so a double tap there does nothing. */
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
      variant="ghost"
      aria-expanded={isOpen}
      onClick={() => {
        setIsOpen(!isOpen);
      }}
    >
      Joueurs
    </Button>
  );

  return (
    <nav aria-label="Commandes du capitaine" className="mx-auto w-full max-w-md px-3 pt-2">
      <div className="flex items-center rounded-2xl bg-foreground/10">
        {round === null ? (
          <>
            <p className="flex h-11 flex-1 items-center gap-2 px-3 text-sm font-semibold">
              <Crown aria-hidden className="size-5" />
              Tu es capitaine
            </p>
            {playersButton}
          </>
        ) : (
          <GameControls round={round} onSend={onSend}>
            {playersButton}
          </GameControls>
        )}
      </div>
      {isOpen && kickable.length > 0 && (
        <Panel className="my-2 max-h-72 overflow-y-auto px-4 py-2">
          <ul aria-label="Joueurs" className="divide-y-2 divide-secondary">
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
        </Panel>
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
        <p className="flex-1 pl-3 text-sm/tight font-semibold">
          Arrêter ? Les points repartent à zéro.
        </p>
        <Button
          variant="destructive"
          onClick={() => {
            onSend({ type: 'stop' });
          }}
        >
          Oui, arrêter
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
    );
  }

  return (
    <>
      {round.step !== 'ranking' && round.step !== 'podium' && (
        <>
          <Button
            size="icon"
            variant="ghost"
            aria-label={round.isPaused ? 'Reprendre' : 'Pause'}
            onClick={() => {
              onSend({ type: round.isPaused ? 'resume' : 'pause' });
            }}
          >
            {round.isPaused ? <Play aria-hidden /> : <Pause aria-hidden />}
          </Button>
          <Button
            variant="ghost"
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
        variant="ghost"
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
    <li className="flex items-center gap-2 py-1">
      <span className="min-w-0 flex-1 font-semibold wrap-break-word">
        {isAsking ? `Retirer ${name} ?` : name}
      </span>
      {isAsking && (
        <Button variant="destructive" onClick={onKick}>
          Oui, retirer
        </Button>
      )}
      <Button
        variant="ghost"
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
