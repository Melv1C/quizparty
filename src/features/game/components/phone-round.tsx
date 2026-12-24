import { FullPageMessage } from '@/components/full-page-message';
import { Button } from '@/components/ui/button';
import type { Length } from '@/features/game/lib/length';
import type { ServerMessage } from '@/features/game/lib/messages';
import { letterOf, type RoundView } from '@/features/game/lib/round-view';
import { LAST_QUESTION, ordinalOf } from '@/features/game/lib/wording';

import { Countdown } from './countdown';
import { StartForm } from './start-form';

type PlayerMessage = Extract<ServerMessage, { type: 'player' }>;

const resultTitle = ({ gain, choice }: PlayerMessage) => {
  if (gain > 0) {
    return `Bien joué ! +${gain} points`;
  }

  return choice === null ? 'Tu n’as pas répondu !' : 'Raté !';
};

/** A question on a phone: the choices, then the wait, then this player's result, up to the podium. */
export function PhoneRound({
  player,
  round,
  onStart,
  onAnswer,
}: {
  player: PlayerMessage;
  round: RoundView;
  onStart: (length: Length) => void;
  onAnswer: (choice: number) => void;
}) {
  if (round.step === 'run') {
    return <FullPageMessage title="Regarde la télé !">Tout le monde court.</FullPageMessage>;
  }

  if (round.step === 'podium') {
    return (
      <FullPageMessage
        title={player.place === 1 ? 'Tu as gagné !' : `Tu finis ${ordinalOf(player.place)} !`}
        actions={player.canStart && <StartForm action="Rejouer" canStart onStart={onStart} />}
      >
        Tu as {player.points} points.
      </FullPageMessage>
    );
  }

  if (round.rightChoice !== null) {
    return (
      <FullPageMessage title={resultTitle(player)}>
        La bonne réponse : {round.choices[round.rightChoice]}. Tu as {player.points} points.
      </FullPageMessage>
    );
  }

  return (
    <main className="mx-auto flex min-h-dvh max-w-sm flex-col justify-center gap-6 px-6 py-8">
      {round.isLast && <p className="text-center font-display text-balance">{LAST_QUESTION}</p>}
      <p className="text-center text-5xl">
        <Countdown timeLeft={round.timeLeft} />
      </p>
      <h1 className="text-center text-2xl font-display">{round.text}</h1>
      <div className="flex flex-col gap-3">
        {round.choices.map((choice, index) => (
          <Button
            key={choice}
            size="choice"
            variant={player.choice === index ? 'default' : 'outline'}
            aria-pressed={player.choice === index}
            onClick={() => {
              onAnswer(index);
            }}
          >
            <span aria-hidden className="text-2xl font-display">
              {letterOf(index)}
            </span>
            {choice}
          </Button>
        ))}
      </div>
      <p className="text-center text-muted-foreground">
        {player.choice === null
          ? 'Choisis ta plateforme.'
          : 'Tu peux changer d’avis jusqu’à la fin.'}
      </p>
    </main>
  );
}
