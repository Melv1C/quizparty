import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { StartForm } from '@/features/game/components/start-form';
import type { ClientMessage } from '@/features/game/lib/messages';
import type { PlayerView } from '@/features/game/lib/screen-view';

const show = (form: HTMLElement | null) => {
  form?.scrollIntoView({ block: 'nearest' });
};

/** The way to the next game on the podium: its settings open in place of the button. */
export function Replay({
  player,
  onSend,
}: {
  player: PlayerView;
  onSend: (message: ClientMessage) => void;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return isOpen ? (
    <div ref={show} className="flex flex-col gap-4">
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
