import { Button } from '@/components/ui/button';

/** What the captain can still accept. */
export function RefusedAnswers({
  answers,
  onAccept,
}: {
  answers: string[];
  onAccept: (answer: string) => void;
}) {
  return (
    <section aria-label="Réponses refusées" className="w-full">
      <h2 className="font-semibold">Tu es capitaine : accepte une réponse refusée à tort.</h2>
      <ul className="mt-3 flex flex-col gap-3">
        {answers.map(answer => (
          <li key={answer}>
            <Button
              size="choice"
              variant="outline"
              onClick={() => {
                onAccept(answer);
              }}
            >
              <span className="min-w-0 flex-1 wrap-break-word">{answer}</span>
              <span className="text-base font-display">Accepter</span>
            </Button>
          </li>
        ))}
      </ul>
    </section>
  );
}
