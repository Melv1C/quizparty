import { Button } from '@/components/ui/button';
import type { ClientMessage } from '@/features/game/lib/messages';
import type { PlayerView } from '@/features/game/lib/screen-view';

import { Replay } from './replay';

export function GoOn({
  player,
  onSend,
}: {
  player: PlayerView;
  onSend: (message: ClientMessage) => void;
}) {
  const { round, captain } = player;

  if (captain === null) {
    return null;
  }

  if (round?.step === 'podium') {
    return <Replay player={player} captain={captain} onSend={onSend} />;
  }

  return (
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
