import { formatNumber } from '@/features/game/lib/number';
import type { RoundView, TvPlayer } from '@/features/game/lib/round-view';
import { LAST_QUESTION, letterOf, progressOf, wordingOf } from '@/features/game/lib/wording';
import { cn } from '@/lib/utils';

import { Countdown } from './countdown';
import { Ranking } from './ranking';

const answeredMark = ({ hasAnswered, isWaiting }: TvPlayer) => {
  if (isWaiting) {
    return 'arrive';
  }

  return hasAnswered ? (
    <>
      <span className="sr-only">a répondu</span> ✓
    </>
  ) : (
    '…'
  );
};

const resultOf = ({ answer, gain, points }: TvPlayer, { type }: RoundView) => (
  <>
    {type !== 'choice' && answer !== null && (
      <>
        {type === 'text' && ': '}
        <span className="inline-block max-w-56 truncate align-bottom">
          {typeof answer === 'number' ? formatNumber(answer) : answer}
        </span>
      </>
    )}
    <span className="sr-only">{` · +${gain} · ${points} points`}</span>
  </>
);

/** What the TV writes over the 3D scene during a question. */
export function TvRound({ players, round }: { players: TvPlayer[]; round: RoundView }) {
  const { step, text, timeLeft, isPaused, rightAnswer, funFact, isLast } = round;

  if (step === 'ranking') {
    return (
      <div className="absolute inset-0 z-10 flex items-center justify-center p-8">
        <Ranking title="Classement" progress={progressOf(round)} players={players} hasGains />
      </div>
    );
  }

  return (
    <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-between gap-4 p-8 text-center">
      <div className="flex max-w-7xl items-center gap-8 rounded-3xl border-4 bg-card px-10 py-6 shadow-block">
        <div>
          <p className="mb-2 flex items-baseline justify-center gap-6 text-3xl font-semibold text-muted-foreground">
            {progressOf(round)}
            {isLast && step === 'question' && (
              <strong className="text-4xl font-display text-destructive">{LAST_QUESTION}</strong>
            )}
          </p>
          <h2
            className={cn('font-display', step === 'reveal' ? 'text-4xl/tight' : 'text-6xl/tight')}
          >
            {text}
          </h2>
        </div>
        {step === 'question' && (
          <p className="w-40 shrink-0 text-9xl">
            <Countdown timeLeft={timeLeft} isPaused={isPaused} />
          </p>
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
            'animate-in delay-1000 duration-500 fill-mode-both fade-in slide-in-from-bottom-8',
        )}
      >
        {rightAnswer !== null && (
          <div className="max-w-5xl rounded-3xl border-4 bg-success px-10 py-4 text-success-foreground shadow-block">
            <p className="text-5xl font-display">
              {typeof rightAnswer === 'number' &&
                round.type === 'choice' &&
                `${letterOf(rightAnswer)} · `}
              {wordingOf(round, rightAnswer)}
            </p>
            <p className="mt-2 text-4xl font-medium">{funFact}</p>
          </div>
        )}
        {step !== 'run' && (
          <ul aria-label="Scores" className="flex flex-wrap justify-center gap-3">
            {players.map(player => (
              <li
                key={player.name}
                className="rounded-2xl border-2 bg-card px-4 py-1.5 text-2xl font-semibold"
              >
                {player.name} {step === 'question' ? answeredMark(player) : resultOf(player, round)}
                {!player.isConnected && (
                  <span className="text-muted-foreground"> · déconnecté</span>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
