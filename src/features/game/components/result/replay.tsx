import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { StartForm } from '@/features/game/components/start-form';
import type { ClientMessage } from '@/features/game/lib/messages';
import type { PlayerView } from '@/features/game/lib/screen-view';

const show = (form: HTMLElement | null) => {
  form?.scrollIntoView({ block: 'nearest' });

  form?.focus({ preventScroll: true });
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
    <div ref={show} tabIndex={-1} className="flex flex-col gap-4 outline-none">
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
