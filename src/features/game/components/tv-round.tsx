import { wordingOf } from '@/features/game/lib/answer-wording';
import { authorOf, bluffHintOf } from '@/features/game/lib/bluff/lies';
import type { RoundView, TvPlayer } from '@/features/game/lib/round-view';
import { isAnswering, isSuspense } from '@/features/game/lib/steps/steps';
import { RANKING_SHARE, writesScores } from '@/features/game/lib/tv-texts';
import { progressOf, typeset } from '@/features/game/lib/wording';
import { cn } from '@/lib/utils';

import { Countdown } from './countdown';
import { DoubleBadge, NextQuestion } from './last-question';
import { Ranking } from './ranking';
import { Scores } from './scores';

declare module 'react' {
  interface CSSProperties {
    '--ranking-width'?: string;
  }
}

export function TvRound({ players, round }: { players: TvPlayer[]; round: RoundView }) {
  const { step, rightAnswer, explanation } = round;

  const isOver = !isAnswering(round);

  const isShownByScene = step === 'reveal' && !writesScores(round);

  if (step === 'ranking') {
    return (
      <div
        className="absolute inset-y-0 left-0 z-10 flex w-(--ranking-width) flex-col justify-center gap-6 p-4"
        style={{ '--ranking-width': `${RANKING_SHARE * 100}%` }}
      >
        <Ranking title="Classement" progress={progressOf(round)} players={players} hasGains />
        <NextQuestion round={round} />
      </div>
    );
  }

  return (
    <div
      className={cn(
        'pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-between gap-4 p-8 pb-12 text-center',
        (isOver || step === 'vote') && 'pt-4',
      )}
    >
      <QuestionCard round={round} isOver={isOver} />
      {(round.type === 'choice' || round.type === 'bluff') && (
        <ol aria-label="Propositions" className="sr-only">
          {round.choices.map((choice, index) => (
            <li key={choice}>
              {choice}
              {round.type === 'bluff' &&
                step === 'reveal' &&
                index !== rightAnswer &&
                ` par ${authorOf(round, index)}`}
            </li>
          ))}
        </ol>
      )}
      <div
        className={cn(
          'flex flex-col items-center gap-4',
          step === 'reveal' &&
            'delay-500 duration-500 fill-mode-both fade-in slide-in-from-bottom-8 motion-safe:animate-in',
        )}
      >
        {step === 'reveal' && rightAnswer !== null && (
          <div className="max-w-5xl rounded-3xl border-4 bg-success px-10 py-4 text-success-foreground shadow-block">
            <p className="text-5xl font-display">{wordingOf(round, rightAnswer)}</p>
            <p className="mt-2 text-4xl font-medium text-balance">
              {explanation === null ? null : typeset(explanation)}
            </p>
          </div>
        )}
        {!isSuspense(round) && (
          <div className={cn(isShownByScene && 'sr-only')}>
            <Scores players={players} round={round} />
          </div>
        )}
      </div>
    </div>
  );
}

function QuestionCard({ round, isOver }: { round: RoundView; isOver: boolean }) {
  const { step, text, isLast } = round;
  const isVote = step === 'vote';
  const isSmall = isOver || isVote;
  const isBluff = round.type === 'bluff';

  return (
    <div
      className={cn(
        'relative flex max-w-7xl items-center gap-8 rounded-3xl border-4 px-10 shadow-block',
        isBluff ? 'bg-night text-night-foreground' : 'bg-card',
        isSmall ? 'py-3' : 'py-6',
        isLast && 'mt-4 pl-32',
      )}
    >
      {isLast && (
        <DoubleBadge
          className={cn(
            'absolute',
            isSmall
              ? '-top-2 -left-10 size-32 border-6 text-6xl'
              : '-top-8 -left-16 size-44 border-6 text-8xl',
          )}
        />
      )}
      <div>
        <p
          className={cn(
            'font-semibold',
            isBluff ? 'text-night-muted' : 'text-muted-foreground',
            isSmall ? 'text-2xl' : 'mb-2 text-3xl',
          )}
        >
          {progressOf(round)}
        </p>
        <h2
          className={cn(
            'font-display',
            isOver && 'text-3xl/tight',
            isVote && 'text-4xl/tight',
            !isSmall && 'text-6xl/tight',
          )}
        >
          {typeset(text)}
        </h2>
        {isBluff && !isOver && (
          <p className={cn('font-medium', isVote ? 'text-2xl' : 'mt-2 text-4xl')}>
            {bluffHintOf(round)}
          </p>
        )}
      </div>
      {!isOver && (
        <Countdown
          round={round}
          className={cn('relative -my-1 -mr-3', isVote ? 'size-32 text-5xl' : 'size-44 text-7xl')}
        />
      )}
    </div>
  );
}
