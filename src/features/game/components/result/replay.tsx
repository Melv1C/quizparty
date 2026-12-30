import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { StartForm } from '@/features/game/components/captain/start-form';
import type { CaptainView } from '@/features/game/lib/captain-view';
import type { ClientMessage } from '@/features/game/lib/messages';
import type { PlayerView } from '@/features/game/lib/screen-view';
import { showNearest } from '@/lib/scroll';

const show = (form: HTMLElement | null) => {
  showNearest(form);

  form?.focus({ preventScroll: true });
};

export function Replay({
  player,
  captain,
  onSend,
}: {
  player: PlayerView;
  captain: CaptainView;
  onSend: (message: ClientMessage) => void;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return isOpen ? (
    <div ref={show} tabIndex={-1} className="flex flex-col gap-4 outline-none">
      <StartForm player={player} captain={captain} onSend={onSend} />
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
