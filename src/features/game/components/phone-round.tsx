import { Message } from '@/components/full-page-message';
import { CharacterDrawing } from '@/features/character/components/drawings';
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
  if (round.step === 'question') {
    return <Question key={round.text} player={player} round={round} onSend={onSend} />;
  }

  if (round.step === 'run' || round.step === 'fall') {
    return (
      <div className="my-auto text-center">
        <p className="mb-6 font-semibold text-muted-foreground">{progressOf(round)}</p>
        <Message
          title={typeset(`Regarde ${sharedScreen(player)} !`)}
          picture={
            <div className="motion-safe:animate-run">
              <CharacterDrawing look={player.look} className="h-52" />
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
