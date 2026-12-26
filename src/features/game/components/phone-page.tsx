import { Link, useNavigate } from '@tanstack/react-router';
import { useEffect } from 'react';

import { FullPageMessage } from '@/components/full-page-message';
import { HomeButton } from '@/components/home-button';
import { PageLoading } from '@/components/layout/page-loading';
import { Button } from '@/components/ui/button';
import { readPickedLook } from '@/features/character/lib/picked-look';
import type { ClientMessage, ServerMessage } from '@/features/game/lib/messages';
import type { PlayerView } from '@/features/game/lib/screen-view';
import { useGameSocket } from '@/features/game/lib/use-game-socket';
import { useVibration } from '@/features/game/lib/use-vibration';

import { CaptainControls } from './captain-controls';
import { JoinForm } from './join-form';
import { LeaveGame } from './leave-game';
import { LobbyActions } from './lobby-actions';
import { PhoneRound } from './phone-round';
import { Reconnecting } from './reconnecting';
import { RemotePage } from './remote/remote-page';
import { StartForm } from './start-form';

const secretKey = (code: string) => `secret-${code}`;
const remoteKey = (code: string) => `remote-${code}`;

/** The page of a player. `isByTv` when they came from the TV: another link to the game says they are elsewhere. */
export function PhonePage({ code, isByTv }: { code: string; isByTv: boolean }) {
  const { message, isLost, send } = useGameSocket(() => ({
    type: 'enter',
    code,
    secret: localStorage.getItem(secretKey(code)),
    isRemote: localStorage.getItem(remoteKey(code)) === 'true',
  }));

  useEffect(() => {
    if (message?.type === 'player') {
      localStorage.setItem(secretKey(code), message.secret);

      localStorage.setItem(remoteKey(code), String(message.stage !== undefined));
    }
  }, [code, message]);

  useVibration(message);

  return (
    <Reconnecting isLost={isLost}>
      <PhoneScreen code={code} isByTv={isByTv} message={message} onSend={send} />
    </Reconnecting>
  );
}

const wasRemote = (code: string, isByTv: boolean) =>
  (localStorage.getItem(remoteKey(code)) ?? String(!isByTv)) === 'true';

function PhoneScreen({
  code,
  isByTv,
  message,
  onSend,
}: {
  code: string;
  isByTv: boolean;
  message: ServerMessage | undefined;
  onSend: (message: ClientMessage) => void;
}) {
  const navigate = useNavigate();

  if (message?.type === 'unknown-game' || message?.type === 'kicked' || message?.type === 'left') {
    return <OutOfGame code={code} reason={message.type} isRemote={wasRemote(code, isByTv)} />;
  }

  if (message?.type === 'name-needed') {
    return (
      <JoinForm
        isLikelyRemote={!isByTv}
        refusal={message.refusal}
        onJoin={player => {
          onSend({ type: 'join', ...player, look: readPickedLook() });

          void navigate({ to: '/jouer/$code', params: { code }, replace: true });
        }}
      />
    );
  }

  if (message?.type !== 'player') {
    return <PageLoading />;
  }

  if (message.stage !== undefined) {
    return <RemotePage player={message} stage={message.stage} onSend={onSend} />;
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
      <LeaveGame key="leave" isRemote={false} onSend={onSend} />
    </>
  );
}

function OutOfGame({
  code,
  reason,
  isRemote,
}: {
  code: string;
  reason: 'unknown-game' | 'kicked' | 'left';
  isRemote: boolean;
}) {
  if (reason === 'unknown-game' && localStorage.getItem(secretKey(code)) !== null) {
    return (
      <FullPageMessage
        title="La partie est finie"
        actions={
          <Button asChild size="lg">
            <Link to="/">Rejoindre une autre partie</Link>
          </Button>
        }
      >
        {isRemote
          ? 'Demande le code de la prochaine partie.'
          : 'Lance une nouvelle partie sur la télé, puis tape son code.'}
      </FullPageMessage>
    );
  }

  if (reason === 'unknown-game') {
    return (
      <FullPageMessage title="Partie introuvable" actions={<HomeButton />}>
        Aucune partie n’a le code {code}. Vérifie le {isRemote ? 'lien' : 'code sur la télé'}.
      </FullPageMessage>
    );
  }

  if (reason === 'kicked') {
    return (
      <FullPageMessage title="Tu ne fais plus partie du jeu" actions={<HomeButton />}>
        Le capitaine a retiré ton personnage de cette partie.
      </FullPageMessage>
    );
  }

  return (
    <FullPageMessage
      title="Tu as quitté la partie"
      actions={
        <Button asChild size="lg">
          <Link to="/">Rejoindre une partie</Link>
        </Button>
      }
    >
      Tu peux revenir avec le {isRemote ? 'même lien' : 'code affiché sur la télé'}, mais tu
      repartiras à zéro.
    </FullPageMessage>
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
        actions={player.canStart && <StartForm action="Rejouer" player={player} onSend={onSend} />}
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
      actions={<LobbyActions player={player} onSend={onSend} />}
    >
      {player.isCaptain
        ? 'Tu es capitaine : c’est toi qui lances la partie, dès que vous êtes au moins deux.'
        : 'Prépare ton personnage : il t’attend sur la télé.'}
    </FullPageMessage>
  );
}
