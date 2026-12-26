import type { RoundView, TvPlayer } from '@/features/game/lib/round-view';
import { letterOf, progressOf, typeset, wordingOf } from '@/features/game/lib/wording';
import { cn } from '@/lib/utils';

import { Countdown } from './countdown';
import { CaptainGoesOn, DoubleBadge, NextIsLast } from './last-question';
import { Ranking } from './ranking';
import { Scores } from './scores';

/** What the TV writes over the 3D scene during a question. */
export function TvRound({ players, round }: { players: TvPlayer[]; round: RoundView }) {
  const { step, text, rightAnswer, funFact, isLast } = round;

  const isShownByScene = step === 'reveal' && round.type === 'choice' && !isLast;

  if (step === 'ranking') {
    return (
      <div className="absolute inset-y-0 left-0 z-10 flex w-2/5 flex-col justify-center gap-6 p-4">
        <Ranking title="Classement" progress={progressOf(round)} players={players} hasGains />
        <NextIsLast round={round} />
        <CaptainGoesOn />
      </div>
    );
  }

  return (
    <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-between gap-4 p-8 text-center">
      <div
        className={cn(
          'relative flex max-w-7xl items-center gap-8 rounded-3xl border-4 bg-card px-10 py-6 shadow-block',
          isLast && 'mt-4 pl-32',
        )}
      >
        {isLast && <DoubleBadge className="absolute -top-8 -left-16 size-44 border-6 text-8xl" />}
        <div>
          <p className="mb-2 text-3xl font-semibold text-muted-foreground">{progressOf(round)}</p>
          <h2
            className={cn(
              'font-display',
              step === 'fall' || step === 'reveal' ? 'text-4xl/tight' : 'text-6xl/tight',
            )}
          >
            {typeset(text)}
          </h2>
        </div>
        {step === 'question' && (
          <Countdown round={round} className="relative -my-1 -mr-3 size-44 text-7xl" />
        )}
      </div>
      {round.type === 'choice' && (
        <ol className="sr-only">
          {round.choices.map(choice => (
            <li key={choice}>{choice}</li>
          ))}
        </ol>
      )}
      <div
        className={cn(
          'flex flex-col items-center gap-4',
          step === 'reveal' &&
            'animate-in delay-500 duration-500 fill-mode-both fade-in slide-in-from-bottom-8',
        )}
      >
        {step === 'reveal' && rightAnswer !== null && (
          <div className="max-w-5xl rounded-3xl border-4 bg-success px-10 py-4 text-success-foreground shadow-block">
            <p className="text-5xl font-display">
              {typeof rightAnswer === 'number' &&
                round.type === 'choice' &&
                `${letterOf(rightAnswer)} · `}
              {wordingOf(round, rightAnswer)}
            </p>
            <p className="mt-2 text-4xl font-medium text-balance">
              {funFact === null ? null : typeset(funFact)}
            </p>
          </div>
        )}
        {step !== 'run' && step !== 'fall' && (
          <div className={cn(isShownByScene && 'sr-only')}>
            <Scores players={players} round={round} />
          </div>
        )}
      </div>
    </div>
  );
}
