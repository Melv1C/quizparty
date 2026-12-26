import { lazy, Suspense, useMemo, useState } from 'react';

import { CaptainControls } from '@/features/game/components/captain-controls';
import { LeaveGame } from '@/features/game/components/leave-game';
import { Lobby } from '@/features/game/components/lobby/lobby';
import { Looks } from '@/features/game/components/looks';
import { Reacting } from '@/features/game/components/reacting';
import type { ClientMessage } from '@/features/game/lib/messages';
import { floorOf, type PlayerView, type StageView } from '@/features/game/lib/screen-view';
import { GameSound } from '@/features/sound/components/game-sound';
import {
  canDrawStage,
  keepStageChoice,
  readStageChoice,
  type StageChoice,
} from '@/features/stage/lib/stage-choice';
import { cn } from '@/lib/utils';

import { NoStage } from './no-stage';
import { RemoteRound } from './remote-round';

// WARNING: a static import would load Three.js on the phones in front of the TV
const Stage = lazy(async () => {
  const { Stage: component } = await import('@/features/stage/components/stage');

  return { default: component };
});

/** The page of a player who is not in front of the TV: the stage, and their answers beside or below it. A slow device only gets the answers. */
export function RemotePage({
  player,
  stage: { world, players },
  onSend,
}: {
  player: PlayerView;
  stage: StageView;
  onSend: (message: ClientMessage) => void;
}) {
  const { name, round, isCaptain } = player;
  const canDraw = useMemo(() => canDrawStage(), []);
  const [choice, setChoice] = useState(readStageChoice);
  const hasStage = canDraw && choice !== 'dropped';

  const choose = (next: StageChoice) => {
    setChoice(next);

    keepStageChoice(next);
  };

  return (
    <main
      data-floor={floorOf(player)}
      data-screen="remote"
      className={cn(
        'flex min-h-dvh flex-col',
        hasStage && 'landscape:h-dvh landscape:flex-row landscape:items-center',
      )}
    >
      <Reacting players={players} />
      {hasStage ? (
        <section
          aria-label="Scène"
          className="relative aspect-video max-h-dvh w-full border-b-3 bg-secondary landscape:min-w-0 landscape:flex-1 landscape:border-y-3"
        >
          {(round === null || round.step === 'podium') && <Looks players={players} />}
          {round?.isPaused === true && (
            <output className="absolute inset-0 z-20 flex items-center justify-center bg-background/90 text-5xl font-display">
              Pause
            </output>
          )}
          <Suspense>
            <Stage
              world={world}
              players={players}
              round={round}
              mine={name}
              onTooSlow={
                choice === 'kept'
                  ? undefined
                  : () => {
                      choose('dropped');
                    }
              }
            />
          </Suspense>
        </section>
      ) : (
        <NoStage
          canDraw={canDraw}
          isPaused={round?.isPaused === true}
          onTurnOn={() => {
            choose('kept');
          }}
        />
      )}
      <div
        className={cn(
          'flex flex-1 flex-col',
          hasStage &&
            'landscape:h-full landscape:w-96 landscape:flex-none landscape:scroll-pb-60 landscape:overflow-y-auto landscape:border-l-3 xl:landscape:w-md',
        )}
      >
        <div className="flex h-12 shrink-0 items-center justify-end px-3">
          <GameSound view={{ world, players, round }} screen="remote" />
        </div>
        {isCaptain && <CaptainControls player={player} onSend={onSend} />}
        <div className="mx-auto flex w-full max-w-md flex-1 flex-col gap-4 px-4 pt-3">
          {round === null ? (
            <Lobby player={player} onSend={onSend}>
              Prépare ton personnage : la partie commence bientôt.
            </Lobby>
          ) : (
            <RemoteRound player={player} players={players} round={round} onSend={onSend} />
          )}
        </div>
        <LeaveGame hasTv={player.hasTv} isRemote onSend={onSend} />
      </div>
    </main>
  );
}
