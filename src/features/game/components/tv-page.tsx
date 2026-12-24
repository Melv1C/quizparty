import { QRCodeSVG } from 'qrcode.react';

import { PageLoading } from '@/components/layout/page-loading';
import { useGameSocket } from '@/features/game/lib/use-game-socket';
import { Stage } from '@/features/stage/components/stage';

import { ConnectionLost } from './connection-lost';
import { Ranking } from './ranking';
import { TvRound } from './tv-round';

/** The game on the TV: the 3D scene, and the way to join it. */
export function TvPage() {
  const { message, isLost } = useGameSocket(() => ({ type: 'host' }));

  if (isLost) {
    return <ConnectionLost />;
  }

  if (message?.type !== 'tv') {
    return <PageLoading />;
  }

  const { code, players, round } = message;

  return (
    <main className="flex h-dvh">
      <h1 className="sr-only">Dernier Mot</h1>
      {round === null && <JoinPanel code={code} />}
      {round?.step === 'podium' && (
        <section aria-label="Podium" className="flex w-2/5 flex-col justify-center p-4">
          <Ranking title="Podium" players={players} />
        </section>
      )}
      <section key="stage" aria-label="Joueurs" className="relative min-w-0 flex-1">
        {round === null || round.step === 'podium' ? (
          <ul className="sr-only">
            {players.map(({ name }) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        ) : (
          <TvRound players={players} round={round} />
        )}
        {round?.isPaused === true && (
          <output className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-background/80 text-center">
            <strong className="text-9xl font-display">Pause</strong>
            <span className="mt-4 text-3xl">Le jeu reprend quand le capitaine le décide.</span>
          </output>
        )}
        <Stage key="canvas" players={players} round={round} />
      </section>
    </main>
  );
}

function JoinPanel({ code }: { code: string }) {
  return (
    <section
      aria-label="Rejoindre la partie"
      className="flex w-1/3 flex-col items-center justify-center gap-6 p-8 text-center"
    >
      <p className="text-3xl font-display">Scanne pour jouer</p>
      <QRCodeSVG
        value={`${location.origin}/jouer/${code}`}
        title="QR code pour rejoindre la partie"
        marginSize={4}
        className="h-auto w-full max-w-sm"
      />
      <p className="text-2xl">
        ou va sur <strong>{location.host}</strong> et tape le code
      </p>
      <p className="text-8xl font-display">{code}</p>
    </section>
  );
}
