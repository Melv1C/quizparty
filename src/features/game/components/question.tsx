import { Check } from 'lucide-react';
import { useState } from 'react';

import { Panel } from '@/components/panel';
import { Button } from '@/components/ui/button';
import type { AnswerValue } from '@/features/game/lib/answer';
import { MAX_TEXT_LENGTH } from '@/features/game/lib/limits';
import type { ClientMessage } from '@/features/game/lib/messages';
import type { RoundView } from '@/features/game/lib/round-view';
import type { PlayerView } from '@/features/game/lib/screen-view';
import { letterOf, progressOf, typeset, wordingOf } from '@/features/game/lib/wording';
import { CHOICE_PAINTS } from '@/lib/paint';
import { cn } from '@/lib/utils';

import { Countdown } from './countdown';
import { DoubleBadge } from './last-question';
import { NumberForm } from './number-form';
import { TextForm } from './text-form';

declare module 'react' {
  interface CSSProperties {
    '--paint'?: string | undefined;
  }
}

const hintOf = ({ answer, isWaiting }: PlayerView, { type, isLast, isPaused }: RoundView) => {
  if (isWaiting) {
    return `Tu joues à la prochaine ${isLast ? 'partie' : 'question'}. Regarde la partie en attendant.`;
  }

  if (isPaused && answer === null) {
    return 'Tu pourras répondre après la pause.';
  }

  if (type === 'choice') {
    return 'Choisis ta plateforme. Ton choix est définitif.';
  }

  return type === 'number'
    ? 'Plus tu es proche, plus tu marques.'
    : 'Les accents et les petites fautes ne comptent pas.';
};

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

  const hasAnswered = player.answer !== null;
  const isTyped = round.type !== 'choice';

  return (
    <>
      <div
        className={cn(
          isCompact ? 'pt-7' : 'pt-9',
          !isCompact && (isTyped ? 'mt-auto' : 'flex flex-1 flex-col'),
        )}
      >
        <Panel
          className={cn(
            'relative flex flex-1 flex-col px-4 pt-3 pb-5 short:pb-3',
            isCompact ? 'gap-2' : 'gap-4 short:gap-2',
          )}
        >
          <Countdown
            round={round}
            className={cn(
              'absolute left-1/2 -translate-x-1/2',
              isCompact ? '-top-7 size-16 text-2xl' : '-top-9 size-20 text-3xl',
            )}
          />
          <Header round={round} />
          <h1
            className={cn(
              'my-auto text-center font-display text-balance',
              isCompact ? 'text-xl/tight' : 'pt-2 text-2xl/tight short:pt-0 short:text-xl/tight',
            )}
          >
            {typeset(round.text)}
          </h1>
          {isTyped && !player.isWaiting && (
            <Typed player={player} round={round} onAnswer={sendAnswer} />
          )}
        </Panel>
      </div>
      {round.type === 'choice' && !player.isWaiting && (
        <fieldset
          disabled={round.isPaused || hasAnswered}
          aria-label="Réponses"
          className="contents"
        >
          <div className={cn('@container', !isCompact && 'flex flex-1 flex-col')}>
            <div
              className={cn(
                'grid',
                isCompact ? 'gap-2.5 @xs:grid-cols-2' : 'flex-1 auto-rows-fr gap-3 short:gap-2',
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
      <output
        className={cn(
          'flex min-h-6 items-center justify-center gap-2 text-center font-medium text-balance text-muted-foreground',
          !isCompact && isTyped && 'mb-auto',
        )}
      >
        {hasAnswered ? (
          <>
            <Check aria-hidden className="size-6 shrink-0 stroke-3" />
            C’est validé ! On attend les autres.
          </>
        ) : (
          hintOf(player, round)
        )}
      </output>
    </>
  );
}

function Header({ round }: { round: RoundView }) {
  return (
    <div className="flex min-h-9 items-start justify-between">
      <p className="max-w-24 text-sm/tight font-semibold text-muted-foreground">
        {round.isLast ? 'Dernière question' : progressOf(round)}
      </p>
      {round.isLast && <DoubleBadge className="-mt-7 -mr-6 size-16 text-3xl" />}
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

  if (answer !== null) {
    return (
      <p className="rounded-2xl bg-secondary px-4 py-3 text-center font-semibold">
        Ta réponse :{' '}
        <strong className="block text-3xl font-display wrap-break-word">
          {wordingOf(round, answer)}
        </strong>
      </p>
    );
  }

  return (
    <fieldset disabled={round.isPaused}>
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

function Choice({
  index,
  isCompact,
  isChosen,
  onChoose,
  children,
}: {
  index: number;
  isCompact: boolean;
  isChosen: boolean;
  onChoose: () => void;
  children: string;
}) {
  return (
    <Button
      size={isCompact ? 'choice-compact' : 'choice'}
      variant="platform"
      aria-pressed={isChosen}
      style={{ '--paint': CHOICE_PAINTS[index] }}
      onClick={onChoose}
    >
      <span
        aria-hidden
        className={cn(
          'flex shrink-0 items-center justify-center rounded-lg bg-secondary font-display text-secondary-foreground',
          isCompact ? 'size-8 text-xl' : 'size-11 text-2xl',
        )}
      >
        {isCompact && isChosen ? <Check className="size-6 stroke-3" /> : letterOf(index)}
      </span>
      <span className="min-w-0 flex-1 wrap-break-word">{children}</span>
      {isChosen && !isCompact && <Check className="size-7 stroke-3" />}
    </Button>
  );
}
