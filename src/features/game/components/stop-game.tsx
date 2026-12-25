import { useState } from 'react';

import { Button } from '@/components/ui/button';
import type { ClientMessage } from '@/features/game/lib/messages';

/** For the owner of the laptop, in the corner of the TV. The question takes the place of the button, so a double click does nothing. */
export function StopGame({ onSend }: { onSend: (message: ClientMessage) => void }) {
  const [isAsking, setIsAsking] = useState(false);

  return (
    <aside
      aria-label="Arrêter la partie"
      className="absolute bottom-0 left-0 z-30 rounded-tr-xl border-t-2 border-r-2 bg-card"
    >
      {isAsking ? (
        <div className="flex items-center gap-4 p-4 text-2xl">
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
          <Button
            size="tv"
            variant="outline"
            onClick={() => {
              setIsAsking(false);
            }}
          >
            Annuler
          </Button>
        </div>
      ) : (
        <Button
          size="corner"
          variant="ghost"
          onClick={() => {
            setIsAsking(true);
          }}
        >
          Arrêter la partie
        </Button>
      )}
    </aside>
  );
}
