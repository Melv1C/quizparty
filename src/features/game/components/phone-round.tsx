import { Message } from '@/components/full-page-message';
import { CharacterDrawing } from '@/features/character/components/drawings';
import type { ClientMessage } from '@/features/game/lib/messages';
import type { RoundView } from '@/features/game/lib/round-view';
import type { PlayerView } from '@/features/game/lib/screen-view';
import { sharedScreen } from '@/features/game/lib/shared-screen';
import { momentKeyOf } from '@/features/game/lib/steps/moment';
import { isAnswering, isSuspense } from '@/features/game/lib/steps/steps';
import { progressOf, suspenseOf, typeset } from '@/features/game/lib/wording';

import { Question } from './question';
import { PlayerResult } from './result/player-result';

export function PhoneRound({
  player,
  round,
  onSend,
}: {
  player: PlayerView;
  round: RoundView;
  onSend: (message: ClientMessage) => void;
}) {
  if (isAnswering(round)) {
    return (
      <>
        <Question key={momentKeyOf(round)} player={player} round={round} onSend={onSend} />
        {round.type !== 'choice' && round.step === 'question' && player.answer !== null && (
          <CharacterDrawing
            look={player.look}
            className="mx-auto mt-6 h-40 short:mt-0 short:h-24 lying:hidden"
          />
        )}
      </>
    );
  }

  if (isSuspense(round)) {
    return (
      <div className="my-auto text-center lying:col-span-2 lying:mx-auto">
        <p className="mb-6 font-semibold text-muted-foreground short:mb-2">{progressOf(round)}</p>
        <Message
          title={typeset(`Regarde ${sharedScreen(player)} !`)}
          picture={
            <div className="motion-safe:animate-run">
              <CharacterDrawing look={player.look} className="h-52 short:h-32" />
            </div>
          }
        >
          {suspenseOf(round)}
        </Message>
      </div>
    );
  }

  return <PlayerResult player={player} round={round} onSend={onSend} />;
}
