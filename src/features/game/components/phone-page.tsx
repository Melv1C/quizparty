import { Link } from '@tanstack/react-router';
import { useEffect } from 'react';

import { BallPitEdge } from '@/components/ball-pit-edge';
import { FullPageMessage } from '@/components/full-page-message';
import { HomeButton } from '@/components/home-button';
import { PageLoading } from '@/components/layout/page-loading';
import { Button } from '@/components/ui/button';
import { LookPicker } from '@/features/character/components/look-picker';
import { keepPickedLook, readPickedLook } from '@/features/character/lib/picked-look';
import { MAX_NAME_LENGTH, MAX_PLAYERS } from '@/features/game/lib/limits';
import type { ClientMessage, Refusal, ServerMessage } from '@/features/game/lib/messages';
import type { PlayerView } from '@/features/game/lib/screen-view';
import { useGameSocket } from '@/features/game/lib/use-game-socket';
import { useVibration } from '@/features/game/lib/use-vibration';

import { CaptainControls } from './captain-controls';
import { LeaveGame } from './leave-game';
import { PhoneRound } from './phone-round';
import { Reconnecting } from './reconnecting';
import { StartForm } from './start-form';
import { TextForm } from './text-form';

const REFUSALS: Record<Refusal, string> = {
  'name-empty': 'Écris ton prénom pour rejoindre la partie.',
  'name-taken': 'Ce prénom est déjà pris. Choisis-en un autre.',
  'game-full': `La partie est complète : ${MAX_PLAYERS} joueurs maximum.`,
};

const secretKey = (code: string) => `secret-${code}`;

export function PhonePage({ code }: { code: string }) {
  const { message, isLost, send } = useGameSocket(() => ({
    type: 'enter',
    code,
    secret: localStorage.getItem(secretKey(code)),
  }));

  useEffect(() => {
    if (message?.type === 'player') {
      localStorage.setItem(secretKey(code), message.secret);
    }
  }, [code, message]);

  useVibration(message);

  return (
    <Reconnecting isLost={isLost}>
      <PhoneScreen code={code} message={message} onSend={send} />
    </Reconnecting>
  );
}

function PhoneScreen({
  code,
  message,
  onSend,
}: {
  code: string;
  message: ServerMessage | undefined;
  onSend: (message: ClientMessage) => void;
}) {
  if (message?.type === 'unknown-game' && localStorage.getItem(secretKey(code)) !== null) {
    return (
      <FullPageMessage
        title="La partie est finie"
        actions={
          <Button asChild size="lg">
            <Link to="/">Rejoindre une autre partie</Link>
          </Button>
        }
      >
        Lance une nouvelle partie sur la télé, puis tape son code.
      </FullPageMessage>
    );
  }

  if (message?.type === 'unknown-game') {
    return (
      <FullPageMessage title="Partie introuvable" actions={<HomeButton />}>
        Aucune partie n’a le code {code}. Vérifie le code sur la télé.
      </FullPageMessage>
    );
  }

  if (message?.type === 'kicked') {
    return (
      <FullPageMessage title="Tu ne fais plus partie du jeu" actions={<HomeButton />}>
        Le capitaine a retiré ton personnage de cette partie.
      </FullPageMessage>
    );
  }

  if (message?.type === 'left') {
    return (
      <FullPageMessage
        title="Tu as quitté la partie"
        actions={
          <Button asChild size="lg">
            <Link to="/">Rejoindre une partie</Link>
          </Button>
        }
      >
        Tu peux revenir avec le code affiché sur la télé, mais tu repartiras à zéro.
      </FullPageMessage>
    );
  }

  if (message?.type === 'name-needed') {
    return (
      <main className="mx-auto flex min-h-dvh max-w-sm flex-col justify-center px-6 py-16">
        <h1 className="mb-8 text-center text-4xl font-display">Qui es-tu ?</h1>
        <TextForm
          label="Ton prénom"
          action="Rejoindre la partie"
          autoComplete="given-name"
          maxLength={MAX_NAME_LENGTH}
          error={message.refusal === null ? undefined : REFUSALS[message.refusal]}
          onSend={name => {
            onSend({ type: 'join', name, look: readPickedLook() });
          }}
        />
        <BallPitEdge />
      </main>
    );
  }

  if (message?.type !== 'player') {
    return <PageLoading />;
  }

  const isPaused = message.round?.isPaused === true;

  return (
    <>
      {(message.isCaptain || isPaused) && (
        <header className="relative z-10 -mb-16">
          {message.isCaptain && <CaptainControls player={message} onSend={onSend} />}
          {isPaused && (
            <output className="flex h-16 items-center justify-center bg-primary text-2xl font-display text-primary-foreground">
              Pause
            </output>
          )}
        </header>
      )}
      <PlayerScreen key="screen" player={message} onSend={onSend} />
      <LeaveGame key="leave" onSend={onSend} />
    </>
  );
}

function PlayerScreen({
  player,
  onSend,
}: {
  player: PlayerView;
  onSend: (message: ClientMessage) => void;
}) {
  if (player.isWaiting) {
    const isOver = player.round?.step === 'podium' || player.round?.isLast === true;

    return (
      <FullPageMessage
        title={`Bienvenue, ${player.name} !`}
        actions={player.canStart && <StartForm action="Rejouer" canStart onSend={onSend} />}
      >
        Tu joues à la prochaine {isOver ? 'partie' : 'question'}. Regarde la télé en attendant.
      </FullPageMessage>
    );
  }

  if (player.round !== null) {
    return <PhoneRound player={player} round={player.round} onSend={onSend} />;
  }

  return (
    <FullPageMessage
      title={`Bienvenue, ${player.name} !`}
      actions={
        <div className="flex flex-col gap-8">
          <LookPicker
            look={player.look}
            takenColours={player.takenColours}
            onPick={change => {
              keepPickedLook(change);

              onSend({ type: 'look', change });
            }}
          />
          {player.isCaptain && (
            <StartForm action="Lancer la partie" canStart={player.canStart} onSend={onSend} />
          )}
        </div>
      }
    >
      {player.isCaptain
        ? 'Tu es capitaine : c’est toi qui lances la partie, dès que vous êtes au moins deux.'
        : 'Prépare ton personnage : il t’attend sur la télé.'}
    </FullPageMessage>
  );
}
