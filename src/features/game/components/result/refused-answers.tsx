import { Button } from '@/components/ui/button';
import type { ClientMessage } from '@/features/game/lib/messages';
import type { PlayerView } from '@/features/game/lib/screen-view';

/** What the captain can still accept, if anything. */
export function RefusedAnswers({
  player: { refusedAnswers },
  onSend,
}: {
  player: PlayerView;
  onSend: (message: ClientMessage) => void;
}) {
  if (refusedAnswers.length === 0) {
    return null;
  }

  return (
    <section aria-label="Réponses refusées">
      <h2 className="font-semibold">Accepte une réponse refusée à tort :</h2>
      <ul className="-mx-1 mt-1 flex max-h-40 flex-col gap-2.5 overflow-y-auto px-1 pt-1 pb-2">
        {refusedAnswers.map(answer => (
          <li key={answer}>
            <Button
              size="choice-compact"
              variant="outline"
              onClick={() => {
                onSend({ type: 'accept', answer });
              }}
            >
              <span className="min-w-0 flex-1 pl-1.5 wrap-break-word">{answer}</span>
              <span className="pr-1.5 text-primary">Accepter</span>
            </Button>
          </li>
        ))}
      </ul>
    </section>
  );
}
