import { Link, useNavigate } from '@tanstack/react-router';
import { Pause } from 'lucide-react';
import { useEffect } from 'react';

import { FullPageMessage, Message } from '@/components/full-page-message';
import { HomeButton } from '@/components/home-button';
import { PageLoading } from '@/components/layout/page-loading';
import { Button } from '@/components/ui/button';
import { CharacterDrawing } from '@/features/character/components/drawings';
import { Mascot } from '@/features/character/components/mascot';
import { readPickedLook } from '@/features/character/lib/picked-look';
import { CaptainControls } from '@/features/game/components/captain/captain-controls';
import type { ClientMessage, ServerMessage } from '@/features/game/lib/messages';
import { floorOf, type PlayerView } from '@/features/game/lib/screen-view';
import { sharedScreen } from '@/features/game/lib/shared-screen';
import { useGameSocket } from '@/features/game/lib/socket/use-game-socket';
import { momentKeyOf } from '@/features/game/lib/steps/moment';
import { isAnswering } from '@/features/game/lib/steps/steps';
import { useVibration } from '@/features/game/lib/vibration/use-vibration';
import { joinsNext, typeset } from '@/features/game/lib/wording';

import { JoinForm } from './join-form';
import { LeaveGame } from './leave-game';
import { Lobby } from './lobby/lobby';
import { TurnedAway } from './lobby/turned-away';
import { PhoneRound } from './phone-round';
import { Reconnecting } from './reconnecting';
import { RemotePage } from './remote/remote-page';
import { Announcement } from './result/announcement';
import { GoOn } from './result/go-on';
import { ReportQuestion } from './result/report-question';
import { TopOfStep } from './top-of-step';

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
    return <OutOfGame code={code} reason={message.type} />;
  }

  if (message?.type === 'name-needed') {
    return (
      <JoinForm
        hasTv={message.hasTv}
        isLikelyRemote={!isByTv || !message.hasTv}
        refusal={message.refusal}
        onJoin={player => {
          onSend({ type: 'join', ...player, look: readPickedLook() });

          void navigate({ to: '/jouer/$code', params: { code }, replace: true });
        }}
      />
    );
  }

  if (message?.type === 'turned-away') {
    return <TurnedAway reason={message.reason} />;
  }

  if (message?.type !== 'player') {
    return <PageLoading />;
  }

  return (
    <>
      {message.stage === undefined ? (
        <NearPage player={message} onSend={onSend} />
      ) : (
        <RemotePage player={message} stage={message.stage} onSend={onSend} />
      )}
      <output className="sr-only">
        <Announcement key={momentKeyOf(message.round)} player={message} />
      </output>
    </>
  );
}

function NearPage({
  player,
  onSend,
}: {
  player: PlayerView;
  onSend: (message: ClientMessage) => void;
}) {
  const { round, captain, isWaiting } = player;
  const hasDial = round !== null && isAnswering(round) && !isWaiting;

  return (
    <div
      data-floor={floorOf(player)}
      className="flex min-h-dvh flex-col overflow-clip pt-safe px-safe"
    >
      <TopOfStep round={round} />
      {captain !== null && (
        <CaptainControls round={round} kickable={captain.kickable} onSend={onSend} />
      )}
      <main className="relative isolate mx-auto flex w-full max-w-md flex-1 flex-col gap-4 px-4 pt-4 short:gap-3 short:pt-2 lying:grid lying:max-w-3xl lying:grid-cols-2 lying:content-center lying:pt-1">
        <output className="contents">
          {round?.isPaused === true && !hasDial && (
            <div className="mx-auto flex h-10 items-center gap-2 rounded-full bg-foreground px-5 text-lg font-display text-background lying:col-span-2">
              <Pause aria-hidden className="size-5 fill-current" />
              Pause
            </div>
          )}
        </output>
        <PlayerScreen player={player} onSend={onSend} />
      </main>
      <div className="mx-auto w-full max-w-md lying:flex lying:max-w-3xl lying:flex-wrap lying:items-end">
        <ReportQuestion player={player} onSend={onSend} />
        <LeaveGame player={player} isRemote={false} onSend={onSend} />
      </div>
    </div>
  );
}

function OutOfGame({ code, reason }: { code: string; reason: 'unknown-game' | 'kicked' | 'left' }) {
  if (reason === 'unknown-game' && localStorage.getItem(secretKey(code)) !== null) {
    return (
      <FullPageMessage
        title="La partie est finie"
        picture={<Mascot face="happy" />}
        actions={
          <Button asChild size="lg">
            <Link to="/" reloadDocument>
              Rejoindre une autre partie
            </Link>
          </Button>
        }
      >
        Lance une nouvelle partie, ou tape le code de la prochaine.
      </FullPageMessage>
    );
  }

  if (reason === 'unknown-game') {
    return (
      <FullPageMessage
        title="Partie introuvable"
        picture={<Mascot face="sad" />}
        actions={
          <Button asChild size="lg">
            <Link to="/" reloadDocument>
              Taper un autre code
            </Link>
          </Button>
        }
      >
        {typeset(`Aucune partie n’a le code ${code}. Vérifie-le, puis réessaie.`)}
      </FullPageMessage>
    );
  }

  if (reason === 'kicked') {
    return (
      <FullPageMessage
        title="Tu ne fais plus partie du jeu"
        picture={<Mascot face="sad" />}
        actions={<HomeButton />}
      >
        Le capitaine a retiré ton personnage de cette partie.
      </FullPageMessage>
    );
  }

  return (
    <FullPageMessage
      title="Tu as quitté la partie"
      picture={<Mascot face="happy" />}
      actions={
        <Button asChild size="lg">
          <Link to="/" reloadDocument>
            Rejoindre une partie
          </Link>
        </Button>
      }
    >
      Tu peux revenir avec le code {code}, mais tu repartiras à zéro.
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
  const { round } = player;

  if (round === null) {
    return <Lobby player={player} onSend={onSend} />;
  }

  if (player.isWaiting) {
    return (
      <div className="my-auto lying:col-span-2 lying:mx-auto">
        <Message
          title={typeset(`Bienvenue, ${player.name} !`)}
          picture={<CharacterDrawing look={player.look} className="h-52 short:h-32" />}
          actions={<GoOn player={player} onSend={onSend} />}
        >
          {joinsNext(round)} Regarde {sharedScreen(player)} en attendant.
        </Message>
      </div>
    );
  }

  return <PhoneRound player={player} round={round} onSend={onSend} />;
}
