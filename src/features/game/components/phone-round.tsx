import { FullPageMessage } from '@/components/full-page-message';
import { Button } from '@/components/ui/button';
import type { AnswerValue } from '@/features/game/lib/answer';
import type { Length } from '@/features/game/lib/length';
import type { ServerMessage } from '@/features/game/lib/messages';
import { letterOf, type RoundView } from '@/features/game/lib/round-view';
import { MAX_TEXT_LENGTH } from '@/features/game/lib/text-answer';
import { LAST_QUESTION, ordinalOf, wordingOf } from '@/features/game/lib/wording';

import { Countdown } from './countdown';
import { NumberForm } from './number-form';
import { StartForm } from './start-form';
import { TextForm } from './text-form';

type PlayerMessage = Extract<ServerMessage, { type: 'player' }>;

const resultTitle = ({ gain, answer }: PlayerMessage) => {
  if (gain > 0) {
    return `Bien joué ! +${gain} points`;
  }

  return answer === null ? 'Tu n’as pas répondu !' : 'Raté !';
};

const hintOf = ({ answer }: PlayerMessage, round: RoundView) => {
  if (round.isPaused) {
    return 'Tu pourras répondre après la pause.';
  }

  if (round.type === 'choice') {
    return answer === null ? 'Choisis ta plateforme.' : 'Tu peux changer d’avis jusqu’à la fin.';
  }

  if (answer === null) {
    return round.type === 'number'
      ? 'Le plus proche gagne.'
      : 'Les accents et les petites fautes ne comptent pas.';
  }

  return `Ta réponse : ${wordingOf(round, answer)}. Tu peux la changer jusqu’à la fin.`;
};

/** A question on a phone: the answer, then the wait, then this player's result, up to the podium. */
export function PhoneRound({
  player,
  round,
  onStart,
  onAnswer,
  onAccept,
}: {
  player: PlayerMessage;
  round: RoundView;
  onStart: (length: Length) => void;
  onAnswer: (answer: AnswerValue) => void;
  onAccept: (answer: string) => void;
}) {
  if (round.step === 'run') {
    return (
      <FullPageMessage title="Regarde la télé !">
        {round.type === 'text' ? 'Les réponses sortent.' : 'Tout le monde court.'}
      </FullPageMessage>
    );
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

  if (round.rightAnswer !== null) {
    return (
      <FullPageMessage
        title={resultTitle(player)}
        actions={
          player.refusedAnswers.length > 0 ? (
            <RefusedAnswers answers={player.refusedAnswers} onAccept={onAccept} />
          ) : undefined
        }
      >
        La bonne réponse : {wordingOf(round, round.rightAnswer)}.{' '}
        {round.type !== 'choice' &&
          player.answer !== null &&
          `Ta réponse : ${wordingOf(round, player.answer)}. `}
        Tu as {player.points} points.
      </FullPageMessage>
    );
  }

  return (
    <main
      key={round.text}
      className="mx-auto flex min-h-dvh max-w-sm flex-col justify-center gap-6 px-6 py-16"
    >
      {round.isLast && <p className="text-center font-display text-balance">{LAST_QUESTION}</p>}
      <p className="text-center text-5xl">
        <Countdown timeLeft={round.timeLeft} isPaused={round.isPaused} />
      </p>
      <h1 className="text-center text-2xl font-display">{round.text}</h1>
      <fieldset disabled={round.isPaused}>
        {round.type === 'number' && <NumberForm unit={round.unit} onSend={onAnswer} />}
        {round.type === 'text' && (
          <TextForm
            label="Ta réponse"
            action="Valider"
            maxLength={MAX_TEXT_LENGTH}
            onSend={onAnswer}
          />
        )}
        {round.type === 'choice' && (
          <Choices choices={round.choices} chosen={player.answer} onChoose={onAnswer} />
        )}
      </fieldset>
      <output className="text-center text-muted-foreground">{hintOf(player, round)}</output>
    </main>
  );
}

function RefusedAnswers({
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

function Choices({
  choices,
  chosen,
  onChoose,
}: {
  choices: string[];
  chosen: AnswerValue | null;
  onChoose: (choice: number) => void;
}) {
  return (
    <div className="flex flex-col gap-3">
      {choices.map((choice, index) => (
        <Button
          key={choice}
          size="choice"
          variant={chosen === index ? 'default' : 'outline'}
          aria-pressed={chosen === index}
          onClick={() => {
            onChoose(index);
          }}
        >
          <span aria-hidden className="text-2xl font-display">
            {letterOf(index)}
          </span>
          {choice}
        </Button>
      ))}
    </div>
  );
}
