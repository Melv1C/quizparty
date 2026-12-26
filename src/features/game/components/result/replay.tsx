import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { StartForm } from '@/features/game/components/start-form';
import type { ClientMessage } from '@/features/game/lib/messages';
import type { PlayerView } from '@/features/game/lib/screen-view';

/** The way to the next game on the podium: its settings open below what the captain was doing. */
export function Replay({
  player,
  onSend,
}: {
  player: PlayerView;
  onSend: (message: ClientMessage) => void;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return isOpen ? (
    <div
      ref={form => {
        form?.scrollIntoView({ block: 'nearest' });
      }}
      className="text-center"
    >
      <StartForm player={player} onSend={onSend} />
    </div>
  ) : (
    <Button
      size="lg"
      className="w-full"
      onClick={() => {
        setIsOpen(true);
      }}
    >
      Rejouer
    </Button>
  );
}
