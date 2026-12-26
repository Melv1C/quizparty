// PROTOTYPE, throwaway. The TV page of the game, with a made-up game.
import { useEffect, useState } from 'react';

import { Ranking } from '@/features/game/components/ranking';
import { TvRound } from '@/features/game/components/tv-round';
import { Stage } from '@/features/stage/components/stage';

import { useArrows, useChannel } from './channel';
import { playersAt, roundAt, type Scene } from './fake-game';
import { clearReactions, react } from './store';

export function TvFrame({ channel }: { channel: string }) {
  const [scene, setScene] = useState<Scene>();

  const send = useChannel(channel, signal => {
    if (signal.type === 'scene') {
      clearReactions();

      setScene(signal.scene);
    } else if (signal.type === 'react') {
      react(signal.reaction);
    }
  });

  useEffect(() => {
    send({ type: 'ready' });
  }, [send]);

  useArrows(by => {
    send({ type: 'flip', by });
  });

  if (scene === undefined) {
    return null;
  }

  const isLight = scene.variant === 'V2' || scene.variant === 'V3';
  const players = playersAt(scene);
  const round = roundAt(scene);

  return (
    <main data-screen="tv" className="relative flex h-dvh overflow-hidden">
      {round?.step === 'podium' && (
        <section className="flex w-2/5 flex-col justify-center p-4">
          <Ranking title="Podium" players={players} />
        </section>
      )}
      <section key="stage" className="relative min-w-0 flex-1">
        {round?.step === 'ranking' && isLight ? (
          <div className="absolute inset-y-0 left-0 z-10 flex w-2/5 items-center p-4">
            <Ranking title="Classement" progress="Question 7 / 15" players={players} hasGains />
          </div>
        ) : (
          round !== null &&
          round.step !== 'podium' && <TvRound isLight={isLight} players={players} round={round} />
        )}
        <Stage key="canvas" world="toy-box" players={players} round={round} isAside={isLight} />
      </section>
    </main>
  );
}
