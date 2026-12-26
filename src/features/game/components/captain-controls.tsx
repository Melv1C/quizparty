import { Crown, Pause, Play } from 'lucide-react';
import { useState, type ReactNode } from 'react';

import { Panel } from '@/components/panel';
import { Button } from '@/components/ui/button';
import type { ClientMessage } from '@/features/game/lib/messages';
import type { RoundView } from '@/features/game/lib/round-view';
import type { PlayerView } from '@/features/game/lib/screen-view';
import { typeset } from '@/features/game/lib/wording';
import { cn } from '@/lib/utils';

const useOpenDuring = (round: RoundView | null) => {
  const text = round?.text ?? '';
  const [openedDuring, setOpenedDuring] = useState<string | null>(null);

  if (openedDuring !== null && openedDuring !== text) {
    setOpenedDuring(null);
  }

  return [
    openedDuring === text,
    (isOpen: boolean) => {
      setOpenedDuring(isOpen ? text : null);
    },
  ] as const;
};

/** The captain's bar, at the top of their screen: opening the players pushes the screen down. "Annuler" takes the place of "Arrêter", so a double tap there does nothing. */
export function CaptainControls({
  player: { round, kickable },
  onSend,
}: {
  player: PlayerView;
  onSend: (message: ClientMessage) => void;
}) {
  const [isOpen, setIsOpen] = useOpenDuring(round);

  const playersButton = kickable.length > 0 && (
    <Button
      variant="ghost"
      className="px-2.5"
      aria-expanded={isOpen}
      onClick={() => {
        setIsOpen(!isOpen);
      }}
    >
      Joueurs ({kickable.length + 1})
    </Button>
  );

  return (
    <nav
      aria-label="Commandes du capitaine"
      className="mx-auto w-full max-w-md px-3 pt-2 short:pt-1 lying:max-w-3xl"
    >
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
  const [isAsking, setIsAsking] = useOpenDuring(round);
  const hasTime = round.step !== 'ranking' && round.step !== 'podium';

  if (isAsking) {
    return (
      <>
        <p className="flex-1 pl-3 text-sm/tight font-semibold">Arrêter ? Tout repart à zéro.</p>
        <Button
          key="confirm"
          variant="destructive"
          className="px-3"
          onClick={() => {
            onSend({ type: 'stop' });
          }}
        >
          Oui, arrêter
        </Button>
        <Button
          key="ask"
          variant="ghost"
          className="px-2.5"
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
      {hasTime && (
        <Button
          size={round.isPaused ? 'default' : 'icon'}
          variant={round.isPaused ? 'outline' : 'ghost'}
          aria-label={round.isPaused ? undefined : 'Pause'}
          onClick={() => {
            onSend({ type: round.isPaused ? 'resume' : 'pause' });
          }}
        >
          {round.isPaused ? (
            <>
              <Play aria-hidden className="fill-current" />
              Reprendre
            </>
          ) : (
            <Pause aria-hidden className="fill-current" />
          )}
        </Button>
      )}
      {children}
      {hasTime && !round.isPaused && (
        <Button
          variant="ghost"
          className="px-2.5"
          onClick={() => {
            onSend({ type: 'skip' });
          }}
        >
          Passer
        </Button>
      )}
      <Button
        key="ask"
        variant="ghost"
        className="ml-auto px-2.5"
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
    <li className="flex flex-wrap items-center justify-end gap-x-2 py-1">
      <span
        className={cn('font-semibold wrap-break-word', isAsking ? 'w-full pt-2' : 'min-w-0 flex-1')}
      >
        {isAsking ? typeset(`Retirer ${name} ?`) : name}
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
