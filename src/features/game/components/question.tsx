import { Check } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

import { Panel } from '@/components/panel';
import type { AnswerValue } from '@/features/game/lib/answer';
import { MAX_TEXT_LENGTH } from '@/features/game/lib/limits';
import type { ClientMessage } from '@/features/game/lib/messages';
import type { RoundView } from '@/features/game/lib/round-view';
import type { PlayerView } from '@/features/game/lib/screen-view';
import { typeset, wordingOf } from '@/features/game/lib/wording';
import { cn } from '@/lib/utils';

import { Countdown } from './countdown';
import { DoubleBadge } from './last-question';
import { NumberForm } from './number-form';
import { Choice } from './question/choice';
import { useIsPast } from './result/use-is-past';
import { TextForm } from './text-form';

const hintOf = ({ answer, isWaiting }: PlayerView, { type, isLast, isPaused }: RoundView) => {
  if (isWaiting) {
    return `Tu joues à la prochaine ${isLast ? 'partie' : 'question'}. Regarde la partie en attendant.`;
  }

  if (isPaused) {
    return answer === null
      ? 'Pause ! Tu pourras répondre après.'
      : 'Pause ! Ta réponse est enregistrée.';
  }

  if (type === 'choice') {
    return 'Un seul essai, et la vitesse paie !';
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

/** A question on a player's own screen, where they answer it once, with a hint about what they can do. */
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
  const hasAnswered = player.answer !== null;
  const isTyped = round.type !== 'choice';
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
      {round.type === 'choice' && !player.isWaiting && (
        <fieldset
          disabled={round.isPaused || hasAnswered}
          aria-label="Réponses"
          className="contents"
        >
          <div
            className={cn(
              '@container',
              !isCompact && 'flex flex-1 flex-col lying:row-span-2 lying:h-full',
            )}
          >
            <div
              className={cn(
                'grid',
                isCompact
                  ? 'gap-1.5 @xs:grid-cols-2 @xs:gap-2'
                  : 'flex-1 auto-rows-fr gap-3 short:gap-2',
                !canTap && 'pointer-events-none',
              )}
            >
              {round.choices.map((choice, index) => (
                <Choice
                  key={choice}
                  index={index}
                  isCompact={isCompact}
                  isChosen={player.answer === index}
                  onChoose={() => {
                    sendAnswer(index);
                  }}
                >
                  {choice}
                </Choice>
              ))}
            </div>
          </div>
        </fieldset>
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
  player: { answer },
  round,
  onAnswer,
}: {
  player: PlayerView;
  round: RoundView;
  onAnswer: (answer: AnswerValue) => void;
}) {
  const [error, setError] = useState<string>();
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
        Ta réponse :{' '}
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
      {round.type === 'number' ? (
        <NumberForm unit={round.unit} onSend={onAnswer} />
      ) : (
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
