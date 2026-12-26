import type { ReactNode } from 'react';

import { NextQuestion } from '@/features/game/components/last-question';
import type { ClientMessage } from '@/features/game/lib/messages';
import type { RoundView } from '@/features/game/lib/round-view';
import type { PlayerView } from '@/features/game/lib/screen-view';

import { GoOn } from './go-on';
import { Podium, Standing } from './podium';
import { ReactionPad } from './reaction-pad';
import { RefusedAnswers } from './refused-answers';
import { Replay } from './replay';
import { Summary } from './summary';

/** What a player reads and does on their own screen from the reveal to the podium: their result, then their reactions. */
export function PlayerResult({
  player,
  round,
  children,
  onSend,
}: {
  player: PlayerView;
  round: RoundView;
  /** On a remote page: what the TV shows the others, in place of the details */
  children?: ReactNode;
  onSend: (message: ClientMessage) => void;
}) {
  const isCompact = children !== undefined;

  return (
    <>
      <div className="my-auto flex flex-col gap-4">
        {round.step === 'podium' ? (
          <Podium player={player} isCompact={isCompact}>
            {player.isCaptain && <Replay player={player} onSend={onSend} />}
            {children}
            {!player.isCaptain && (
              <p className="text-center font-semibold">Une revanche ? Le capitaine la lance.</p>
            )}
          </Podium>
        ) : (
          <>
            {isCompact ? (
              round.step === 'reveal' && <Summary isCompact player={player} round={round} />
            ) : (
              <Standing key={round.text} player={player} isRanking={round.step === 'ranking'}>
                <Summary player={player} round={round} isCompact={false} />
              </Standing>
            )}
            {!isCompact && !player.isCaptain && round.step === 'ranking' && (
              <NextQuestion round={round} />
            )}
            <GoOn player={player} onSend={onSend} />
            {!isCompact && <RefusedAnswers player={player} onSend={onSend} />}
            {children}
          </>
        )}
      </div>
      <ReactionPad player={player} round={round} isCompact={isCompact} onSend={onSend} />
    </>
  );
}
