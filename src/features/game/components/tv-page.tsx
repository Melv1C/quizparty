import { useRouter } from '@tanstack/react-router';
import { QRCodeSVG } from 'qrcode.react';
import { useEffect, useMemo } from 'react';

import { FullPageMessage } from '@/components/full-page-message';
import { PageLoading } from '@/components/layout/page-loading';
import { Panel } from '@/components/panel';
import { Button } from '@/components/ui/button';
import { Mascot } from '@/features/character/components/mascot';
import { MIN_PLAYERS } from '@/features/game/lib/limits';
import type { ClientMessage, ServerMessage } from '@/features/game/lib/messages';
import type { TvView } from '@/features/game/lib/screen-view';
import { useGameSocket } from '@/features/game/lib/socket/use-game-socket';
import { WINNER_TOLD_AT } from '@/features/game/lib/steps/drops';
import { isAnswering } from '@/features/game/lib/steps/steps';
import { useIsPast } from '@/features/game/lib/use-is-past';
import { WINNER_TEASER } from '@/features/game/lib/wording';
import { GameSound } from '@/features/sound/components/game-sound';
import { Stage } from '@/features/stage/components/stage';
import { canDrawStage } from '@/features/stage/lib/stage-choice';
import { SITE_NAME } from '@/lib/site';
import { useKeepAwake } from '@/lib/use-keep-awake';
import { cn } from '@/lib/utils';

import { Invite } from './lobby/invite';
import { TurnedAway } from './lobby/turned-away';
import { Looks } from './looks';
import { Ranking } from './ranking';
import { Reacting } from './reacting';
import { Reconnecting } from './reconnecting';
import { StopGame } from './stop-game';
import { TvRound } from './tv-round';

const SECRET_KEY = 'tv-secret';

export function TvPage() {
  const { message, isLost, send } = useGameSocket(() => ({
    type: 'host',
    secret: sessionStorage.getItem(SECRET_KEY),
  }));

  useKeepAwake();

  useEffect(() => {
    if (message?.type === 'tv') {
      sessionStorage.setItem(SECRET_KEY, message.secret);
    }
  }, [message]);

  return (
    <Reconnecting isLost={isLost}>
      <TvScreen message={message} onSend={send} />
    </Reconnecting>
  );
}

function TvScreen({
  message,
  onSend,
}: {
  message: ServerMessage | undefined;
  onSend: (message: ClientMessage) => void;
}) {
  if (message?.type === 'unknown-game') {
    return (
      <FullPageMessage
        title="La partie est finie"
        picture={<Mascot face="happy" />}
        actions={
          <Button
            size="lg"
            onClick={() => {
              sessionStorage.removeItem(SECRET_KEY);

              location.reload();
            }}
          >
            Lancer une nouvelle partie
          </Button>
        }
      >
        Le serveur a redémarré ou la partie est restée vide trop longtemps.
      </FullPageMessage>
    );
  }

  if (message?.type === 'turned-away') {
    return <TurnedAway reason={message.reason} />;
  }

  if (message?.type !== 'tv') {
    return <PageLoading />;
  }

  const { code, world, players, round } = message;

  return (
    <main
      data-screen="tv"
      data-floor={round?.step === 'podium' ? 'podium' : 'lobby'}
      className="relative flex h-dvh"
    >
      <h1 className="sr-only">{SITE_NAME}</h1>
      {round === null && <JoinPanel code={code} count={players.length} />}
      {round?.step === 'podium' && (
        <section aria-label="Podium" className="flex w-2/5 flex-col justify-center p-4">
          <PodiumPanel players={players} />
        </section>
      )}
      <section key="stage" aria-label="Joueurs" className="relative min-w-0 flex-1">
        {round === null || round.step === 'podium' ? (
          <Looks players={players} />
        ) : (
          <TvRound players={players} round={round} />
        )}
        {round !== null && (
          <p className="absolute right-0 bottom-0 z-10 rounded-tl-xl border-t-2 border-l-2 bg-card px-4 text-2xl/9 text-card-foreground">
            Rejoins la partie sur <strong>{location.host}</strong> avec le code{' '}
            <strong>{code}</strong>
          </p>
        )}
        <output className="contents">
          {round?.isPaused === true && (
            <div
              className={cn(
                'absolute inset-0 z-20 flex bg-border/50',
                isAnswering(round)
                  ? 'items-end justify-center pb-60'
                  : 'items-center justify-end pr-8',
              )}
            >
              <Panel className="border-4 px-12 py-4 text-center">
                <strong className="block text-6xl/tight font-display">Pause</strong>
                <span className="block text-2xl">Le jeu reprend quand le capitaine le décide.</span>
              </Panel>
            </div>
          )}
        </output>
        <Reacting key="reacting" players={players} />
        <TvStage key="canvas" world={world} players={players} round={round} />
        <div key="sound" className="absolute top-4 right-4 z-20">
          <GameSound view={message} screen="tv" />
        </div>
      </section>
      {round !== null && <StopGame key="stop" onSend={onSend} />}
    </main>
  );
}

function TvStage({ world, players, round }: Pick<TvView, 'world' | 'players' | 'round'>) {
  const canDraw = useMemo(() => canDrawStage(), []);

  if (!canDraw) {
    return (
      <p className="absolute inset-y-0 right-0 flex w-3/5 items-center justify-center text-3xl font-semibold">
        Cet appareil ne peut pas afficher la 3D.
      </p>
    );
  }

  return <Stage isUnderTexts world={world} players={players} round={round} />;
}

function PodiumPanel({ players }: Pick<TvView, 'players'>) {
  if (!useIsPast(WINNER_TOLD_AT)) {
    return <p className="text-center text-7xl font-display">{WINNER_TEASER}</p>;
  }

  return (
    <div className="flex flex-col gap-6 duration-500 fade-in slide-in-from-bottom-8 motion-safe:animate-in">
      <Ranking title="Podium" players={players} />
      <p className="text-center text-3xl font-semibold text-balance">
        Une revanche ? Le capitaine la lance depuis son téléphone.
      </p>
    </div>
  );
}

function JoinPanel({ code, count }: { code: string; count: number }) {
  const { href } = useRouter().buildLocation({
    to: '/jouer/$code',
    params: { code },
    search: { ecran: 'tele' },
  });

  return (
    <section
      aria-label="Rejoindre la partie"
      className="flex w-1/3 flex-col items-center justify-center gap-6 p-8 text-center"
    >
      <p className="text-3xl font-display">Scanne pour jouer</p>
      <QRCodeSVG
        value={`${location.origin}${href}`}
        title="QR code pour rejoindre la partie"
        marginSize={4}
        className="h-auto w-full max-w-md rounded-3xl border-4 bg-card shadow-block"
      />
      <p className="text-2xl">
        ou va sur{' '}
        <strong className="block text-4xl/tight font-display wrap-anywhere">{location.host}</strong>{' '}
        et tape le code
      </p>
      <p className="text-8xl font-display">{code}</p>
      <p className="text-2xl font-semibold text-balance">
        {count < MIN_PLAYERS
          ? 'Le premier qui arrive est le capitaine. Il lance la partie dès que vous êtes au moins deux.'
          : 'Tout le monde est là ? Le capitaine lance la partie depuis son téléphone.'}
      </p>
      <div className="text-2xl">
        <Invite code={code} action="Copier le lien d’invitation" canShare={false} size="tv" />
      </div>
    </section>
  );
}
