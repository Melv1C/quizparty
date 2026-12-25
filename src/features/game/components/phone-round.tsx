import { FullPageMessage } from '@/components/full-page-message';
import { Button } from '@/components/ui/button';
import { CharacterDrawing } from '@/features/character/components/drawings';
import type { Look } from '@/features/character/lib/look';
import type { AnswerValue } from '@/features/game/lib/answer';
import { MAX_TEXT_LENGTH } from '@/features/game/lib/limits';
import type { ClientMessage } from '@/features/game/lib/messages';
import type { RoundView } from '@/features/game/lib/round-view';
import type { PlayerView } from '@/features/game/lib/screen-view';
import {
  LAST_QUESTION,
  letterOf,
  ordinalOf,
  progressOf,
  wordingOf,
} from '@/features/game/lib/wording';
import { CHOICE_PAINTS, INK } from '@/lib/paint';
import { cn } from '@/lib/utils';

import { Countdown } from './countdown';
import { NumberForm } from './number-form';
import { StartForm } from './start-form';
import { TextForm } from './text-form';

const resultTitle = ({ gain, answer }: PlayerView) => {
  if (gain > 0) {
    return `Bien joué ! +${gain} points`;
  }

  return answer === null ? 'Tu n’as pas répondu !' : 'Raté !';
};

const hintOf = ({ answer }: PlayerView, round: RoundView) => {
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
  onSend,
}: {
  player: PlayerView;
  round: RoundView;
  onSend: (message: ClientMessage) => void;
}) {
  const sendAnswer = (answer: AnswerValue) => {
    onSend({ type: 'answer', answer });
  };

  if (round.step === 'run') {
    return (
      <FullPageMessage
        title="Regarde la télé !"
        picture={
          <>
            <Progress round={round} />
            <MovingCharacter look={player.look} move="run" />
          </>
        }
      >
        {round.type === 'text' ? 'Les réponses sortent.' : 'Tout le monde court.'}
      </FullPageMessage>
    );
  }

  if (round.step === 'podium') {
    return (
      <FullPageMessage
        picture={<MovingCharacter look={player.look} move={player.place === 1 ? 'hop' : 'stand'} />}
        title={player.place === 1 ? 'Tu as gagné !' : `Tu finis ${ordinalOf(player.place)} !`}
        actions={player.canStart && <StartForm action="Rejouer" player={player} onSend={onSend} />}
      >
        Tu as {player.points} points.
      </FullPageMessage>
    );
  }

  if (round.rightAnswer !== null) {
    return (
      <FullPageMessage
        title={resultTitle(player)}
        picture={
          <>
            <Progress round={round} />
            <MovingCharacter look={player.look} move={player.gain > 0 ? 'hop' : 'tumble'} />
          </>
        }
        actions={
          player.refusedAnswers.length > 0 ? (
            <RefusedAnswers
              answers={player.refusedAnswers}
              onAccept={answer => {
                onSend({ type: 'accept', answer });
              }}
            />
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
      <div className="flex items-center gap-3">
        <div className="flex-1">
          <Progress round={round} />
        </div>
        <p className="text-5xl">
          <Countdown timeLeft={round.timeLeft} isPaused={round.isPaused} />
        </p>
        <div className="flex-1" />
      </div>
      <h1 className="text-center text-2xl font-display">{round.text}</h1>
      <fieldset disabled={round.isPaused}>
        {round.type === 'number' && <NumberForm unit={round.unit} onSend={sendAnswer} />}
        {round.type === 'text' && (
          <TextForm
            label="Ta réponse"
            action="Valider"
            maxLength={MAX_TEXT_LENGTH}
            onSend={sendAnswer}
          />
        )}
        {round.type === 'choice' && (
          <Choices choices={round.choices} chosen={player.answer} onChoose={sendAnswer} />
        )}
      </fieldset>
      <output className="text-center text-muted-foreground">{hintOf(player, round)}</output>
    </main>
  );
}

function Progress({ round }: { round: RoundView }) {
  return <p className="text-sm font-semibold text-muted-foreground">{progressOf(round)}</p>;
}

const MOVES = {
  stand: '',
  run: 'motion-safe:animate-run',
  hop: 'motion-safe:animate-hop',
  tumble: 'motion-safe:animate-tumble',
};

function MovingCharacter({ look, move }: { look: Look; move: keyof typeof MOVES }) {
  return (
    <div className={cn('mb-8 flex justify-center', MOVES[move])}>
      <CharacterDrawing look={look} />
    </div>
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
          <svg aria-hidden viewBox="0 0 40 40" className="size-11">
            <rect
              x={1.5}
              y={1.5}
              width={37}
              height={37}
              rx={9}
              fill={CHOICE_PAINTS[index]}
              stroke={INK}
              strokeWidth={2.5}
            />
            <text x={20} y={28.5} textAnchor="middle" fontSize={24} fontWeight={900} fill={INK}>
              {letterOf(index)}
            </text>
          </svg>
          {choice}
        </Button>
      ))}
    </div>
  );
}
