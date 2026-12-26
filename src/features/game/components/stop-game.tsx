import { useState } from 'react';

import { Button } from '@/components/ui/button';
import type { ClientMessage } from '@/features/game/lib/messages';
import { cn } from '@/lib/utils';

/** For the owner of the laptop, in the corner of the TV. The question takes the place of the button, so a double click does nothing. */
export function StopGame({ onSend }: { onSend: (message: ClientMessage) => void }) {
  const [isAsking, setIsAsking] = useState(false);

  return (
    <aside
      data-slot="panel"
      aria-label="Arrêter la partie"
      className={cn(
        'absolute bottom-0 left-0 z-30 flex items-center rounded-tr-xl border-t-2 border-r-2 bg-card text-2xl text-card-foreground',
        isAsking && 'gap-4 p-4',
      )}
    >
      {isAsking && (
        <>
          <p>Arrêter la partie ? Les points repartent à zéro.</p>
          <Button
            size="tv"
            variant="destructive"
            onClick={() => {
              onSend({ type: 'stop' });
            }}
          >
            Oui, arrêter
          </Button>
        </>
      )}
      <Button
        size={isAsking ? 'tv' : 'corner'}
        variant={isAsking ? 'outline' : 'ghost'}
        onClick={() => {
          setIsAsking(!isAsking);
        }}
      >
        {isAsking ? 'Annuler' : 'Arrêter la partie'}
      </Button>
    </aside>
  );
}
