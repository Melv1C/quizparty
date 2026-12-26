import { Button } from '@/components/ui/button';
import type { ClientMessage } from '@/features/game/lib/messages';
import type { PlayerView } from '@/features/game/lib/screen-view';

import { Replay } from './replay';

/** What only the captain can do to go on: the next question at the ranking, the next game on the podium. */
export function GoOn({
  player,
  onSend,
}: {
  player: PlayerView;
  onSend: (message: ClientMessage) => void;
}) {
  const { round, isCaptain, canStart } = player;

  if (canStart) {
    return <Replay player={player} onSend={onSend} />;
  }

  return (
    isCaptain &&
    round?.step === 'ranking' && (
      <Button
        size="lg"
        className="w-full"
        onClick={() => {
          onSend({ type: 'skip' });
        }}
      >
        {round.position + 1 === round.total ? 'Dernière question' : 'Prochaine question'}
      </Button>
    )
  );
}
