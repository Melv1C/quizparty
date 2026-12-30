import { Check } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

import { Panel } from '@/components/panel';
import type { AnswerValue } from '@/features/game/lib/answer';
import { wordingOf } from '@/features/game/lib/answer-wording';
import { bluffHintOf, MAX_LIE_LENGTH } from '@/features/game/lib/bluff/lies';
import { MAX_TEXT_LENGTH } from '@/features/game/lib/limits';
import type { ClientMessage } from '@/features/game/lib/messages';
import type { RoundView } from '@/features/game/lib/round-view';
import type { PlayerView } from '@/features/game/lib/screen-view';
import { useIsPast } from '@/features/game/lib/use-is-past';
import { joinsNext, typeset } from '@/features/game/lib/wording';
import { cn } from '@/lib/utils';

import { Countdown } from './countdown';
import { DoubleBadge } from './last-question';
import { NumberForm } from './number-form';
import { Choices, type RoundWithChoices } from './question/choices';
import { TextForm } from './text-form';

const hintOf = ({ answer, isWaiting }: PlayerView, round: RoundView) => {
  const { type, step, isPaused } = round;

  if (isWaiting) {
    return `${joinsNext(round)} Regarde la partie en attendant.`;
  }

  if (isPaused) {
    return answer === null
      ? 'Pause ! Tu pourras répondre après.'
      : 'Pause ! Ta réponse est enregistrée.';
  }

  if (type === 'choice') {
    return 'Un seul essai, et la vitesse paie !';
  }

  if (type === 'bluff') {
    return step === 'vote' ? bluffHintOf({ step }) : null;
  }

  return type === 'number'
    ? 'À peu près, ça paie ! Bonus au plus proche.'
    : 'Réponds vite ! Les petites fautes ne comptent pas.';
};

const titleSizeOf = (isCompact: boolean, isTyped: boolean) => {
  if (isCompact) {
    return 'text-xl/tight short:text-lg/tight roomy:py-2 roomy:text-3xl/tight';
  }

  return isTyped
    ? 'pt-2 text-2xl/tight short:pt-0 short:text-xl/tight'
    : 'pt-2 text-question/tight short:pt-0';
};

const LATE_REACTION_TAP = 500;

const hasChoices = (round: RoundView): round is RoundWithChoices =>
  round.type === 'choice' || (round.type === 'bluff' && round.step === 'vote');

export function Question({
  player,
  round,
  isCompact = false,
  onSend,
}: {
  player: PlayerView;
  round: RoundView;
  /** To leave room for the stage */
  isCompact?: boolean;
  onSend: (message: ClientMessage) => void;
}) {
  const sendAnswer = (answer: AnswerValue) => {
    onSend({ type: 'answer', answer });
  };

  const canTap = useIsPast(LATE_REACTION_TAP);
  const isTyped = !hasChoices(round);
  const hasForm = isTyped && !player.isWaiting;

  return (
    <>
      <div
        className={cn(
          !canTap && 'pointer-events-none',
          isCompact ? 'pt-7' : 'pt-9 short:pt-7',
          !isCompact && (isTyped ? 'lying:col-span-2' : 'flex flex-1 flex-col lying:h-full'),
        )}
      >
        <Panel
          className={cn(
            'relative flex flex-1 flex-col px-4 pt-3 pb-5 short:pb-2',
            isCompact ? 'gap-2' : 'gap-4 short:gap-2',
            hasForm && 'short:pb-4 lying:grid lying:grid-cols-2 lying:items-center lying:gap-x-6',
          )}
        >
          <Countdown
            round={round}
            className={cn(
              'absolute left-1/2 -translate-x-1/2',
              isCompact
                ? '-top-7 size-16 text-2xl'
                : '-top-9 size-20 text-3xl short:-top-7 short:size-16 short:text-2xl',
              hasForm && 'lying:left-1/4',
            )}
          />
          <Header round={round} />
          <h1
            className={cn(
              'my-auto text-center font-display text-balance lying:col-start-1',
              titleSizeOf(isCompact, isTyped),
            )}
          >
            {typeset(round.text)}
          </h1>
          {hasForm && <Typed player={player} round={round} onAnswer={sendAnswer} />}
        </Panel>
      </div>
      {hasChoices(round) && !player.isWaiting && (
        <Choices
          player={player}
          round={round}
          isCompact={isCompact}
          canTap={canTap}
          onChoose={sendAnswer}
        />
      )}
      <Hint player={player} round={round} className={cn(isTyped && 'lying:col-span-2')} />
    </>
  );
}

function Hint({
  player,
  round,
  className,
}: {
  player: PlayerView;
  round: RoundView;
  className: string;
}) {
  const hasAnswered = player.answer !== null;

  return (
    <output
      className={cn(
        'min-h-6 text-center font-medium text-balance text-muted-foreground',
        hasAnswered && 'font-bold text-foreground',
        className,
      )}
    >
      {hasAnswered && !round.isPaused
        ? 'C’est validé ! On attend les autres.'
        : hintOf(player, round)}
    </output>
  );
}

function Header({ round }: { round: RoundView }) {
  return (
    <div className="flex min-h-9 items-start justify-between short:-mb-1 lying:col-start-1">
      <p className="max-w-24 text-sm/tight font-semibold text-muted-foreground">
        {round.isLast ? (
          'Dernière question'
        ) : (
          <>
            <span className="sr-only">Question </span>
            {round.position} / {round.total}
          </>
        )}
      </p>
      {round.isLast && <DoubleBadge className="-mt-7 -mr-6 size-16 text-3xl lying:mr-0" />}
    </div>
  );
}

function Typed({
  player: { answer, bluff },
  round,
  onAnswer,
}: {
  player: PlayerView;
  round: RoundView;
  onAnswer: (answer: AnswerValue) => void;
}) {
  const [error, setError] = useState<string>();
  const [sentLie, setSentLie] = useState<string>();
  const formRef = useRef<HTMLFieldSetElement>(null);

  useEffect(() => {
    if (!round.isPaused && matchMedia('(hover: hover) and (pointer: fine)').matches) {
      formRef.current?.querySelector('input')?.focus({ preventScroll: true });
    }
  }, [round.isPaused]);

  if (answer !== null) {
    return (
      <p className="rounded-2xl border-3 bg-sun px-4 py-3 text-center font-semibold lying:col-start-2 lying:row-span-2 lying:row-start-1">
        <Check aria-hidden className="mr-1.5 inline size-5 stroke-4" />
        {bluff === null ? 'Ta réponse' : 'Ton mensonge'} :{' '}
        <strong className="block text-3xl font-display wrap-break-word">
          {wordingOf(round, answer)}
        </strong>
      </p>
    );
  }

  return (
    <fieldset
      ref={formRef}
      disabled={round.isPaused}
      className="lying:col-start-2 lying:row-span-2 lying:row-start-1"
    >
      {round.type === 'number' && <NumberForm unit={round.unit} onSend={onAnswer} />}
      {round.type === 'bluff' && (
        <>
          <p className="mb-4 text-center text-lg/tight font-bold text-balance short:mb-2 short:text-base/tight">
            {bluffHintOf(round)}
          </p>
          <TextForm
            label="Ton mensonge"
            action="Piéger les autres"
            maxLength={MAX_LIE_LENGTH}
            hasCount
            error={sentLie === bluff?.takenLie ? typeset('Déjà pris !') : error}
            onSend={text => {
              const lie = text.trim();

              setSentLie(lie);

              if (lie === '') {
                setError('Écris ton mensonge.');
              } else {
                onAnswer(lie);
              }
            }}
          />
        </>
      )}
      {round.type === 'text' && (
        <TextForm
          label="Ta réponse"
          action="Valider"
          maxLength={MAX_TEXT_LENGTH}
          error={error}
          onSend={text => {
            if (text.trim() === '') {
              setError('Écris ta réponse.');
            } else {
              onAnswer(text);
            }
          }}
        />
      )}
    </fieldset>
  );
}
