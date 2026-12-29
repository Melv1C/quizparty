import { Message } from '@/components/full-page-message';
import { CharacterDrawing } from '@/features/character/components/drawings';
import { isAnswering } from '@/features/game/lib/entered-step';
import type { ClientMessage } from '@/features/game/lib/messages';
import type { RoundView } from '@/features/game/lib/round-view';
import type { PlayerView } from '@/features/game/lib/screen-view';
import { sharedScreen } from '@/features/game/lib/shared-screen';
import { progressOf, suspenseOf, typeset } from '@/features/game/lib/wording';

import { Question } from './question';
import { PlayerResult } from './result/player-result';

/** A question on a phone: the answer, then the wait, then this player's result, up to the podium. */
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
        <Question
          key={`${round.step} ${round.text}`}
          player={player}
          round={round}
          onSend={onSend}
        />
        {round.type !== 'choice' && round.step === 'question' && player.answer !== null && (
          <CharacterDrawing
            look={player.look}
            className="mx-auto mt-6 h-40 short:mt-0 short:h-24 lying:hidden"
          />
        )}
      </>
    );
  }

  if (round.step === 'run' || round.step === 'fall') {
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
