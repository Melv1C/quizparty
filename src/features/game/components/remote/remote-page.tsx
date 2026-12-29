import { lazy, Suspense, useMemo, useState } from 'react';

import { Panel } from '@/components/panel';
import { CaptainControls } from '@/features/game/components/captain/captain-controls';
import { LeaveGame } from '@/features/game/components/leave-game';
import { Lobby } from '@/features/game/components/lobby/lobby';
import { Looks } from '@/features/game/components/looks';
import { Reacting } from '@/features/game/components/reacting';
import { ReportQuestion } from '@/features/game/components/result/report-question';
import { TopOfStep } from '@/features/game/components/top-of-step';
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

const frameOf = ({ round }: PlayerView) =>
  cn(
    'relative aspect-video max-h-dvh min-h-0 w-full border-b-3 bg-secondary landscape:min-w-0 landscape:flex-1 landscape:border-y-3 roomy:mx-6 roomy:overflow-hidden roomy:rounded-3xl roomy:border-4 roomy:shadow-platform',
    round !== null && 'short:portrait:aspect-5/2',
  );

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
  const { name, round, captain } = player;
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
        hasStage && 'landscape:h-dvh landscape:flex-row landscape:items-center landscape:px-safe',
      )}
    >
      <Reacting players={players} />
      <section
        aria-label={hasStage ? 'Scène' : undefined}
        className={hasStage ? frameOf(player) : undefined}
      >
        {hasStage ? (
          <>
            {(round === null || round.step === 'podium') && <Looks players={players} />}
            <output className="contents">
              {round?.isPaused === true && (
                <div className="absolute inset-0 z-20 flex items-center justify-center bg-border/70">
                  <Panel className="px-8 py-4 text-4xl font-display">Pause</Panel>
                </div>
              )}
            </output>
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
          </>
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
          className={
            hasStage
              ? 'absolute bottom-2 left-2 z-30 roomy:bottom-4 roomy:left-4'
              : 'flex justify-end p-2'
          }
        >
          <GameSound
            view={{ world, players, round }}
            screen="remote"
            isOverStage={hasStage && round !== null}
          />
        </div>
      </section>
      <div
        className={cn(
          'relative flex flex-1 flex-col',
          hasStage &&
            'landscape:h-full landscape:w-96 landscape:flex-none landscape:scroll-pb-60 landscape:overflow-y-auto landscape:border-l-3 roomy:w-md',
        )}
      >
        <TopOfStep round={round} />
        {captain !== null && (
          <CaptainControls round={round} kickable={captain.kickable} onSend={onSend} />
        )}
        <div className="isolate mx-auto flex w-full max-w-md flex-1 flex-col gap-4 overflow-clip px-4 pt-4 pb-2 short:gap-3 short:pt-1 flat:landscape:pt-2 roomy:justify-center">
          {round === null ? (
            <Lobby player={player} onSend={onSend} />
          ) : (
            <RemoteRound
              hasStage={hasStage}
              player={player}
              players={players}
              round={round}
              onSend={onSend}
            />
          )}
        </div>
        <ReportQuestion player={player} onSend={onSend} />
        <LeaveGame player={player} isRemote onSend={onSend} />
      </div>
    </main>
  );
}
