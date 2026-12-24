import { QRCodeSVG } from 'qrcode.react';

import { PageLoading } from '@/components/layout/page-loading';
import { useGameSocket } from '@/features/game/lib/use-game-socket';
import { Stage } from '@/features/stage/components/stage';

import { ConnectionLost } from './connection-lost';

/** The game on the TV: the 3D scene, and the way to join it. */
export function TvPage() {
  const { message, isLost } = useGameSocket(() => ({ type: 'host' }));

  if (isLost) {
    return <ConnectionLost />;
  }

  if (message?.type !== 'tv') {
    return <PageLoading />;
  }

  const { code, players } = message;

  return (
    <main className="flex h-dvh">
      <h1 className="sr-only">Dernier Mot</h1>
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
      <section aria-label="Joueurs" className="relative w-2/3">
        <ul className="sr-only">
          {players.map(name => (
            <li key={name}>{name}</li>
          ))}
        </ul>
        <Stage players={players} />
      </section>
    </main>
  );
}
