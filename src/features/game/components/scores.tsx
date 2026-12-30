import { Check } from 'lucide-react';

import { HeadDrawing } from '@/features/character/components/drawings';
import { wordingOf } from '@/features/game/lib/answer-wording';
import { LAST_QUESTION_FACTOR } from '@/features/game/lib/points';
import type { RoundView, TvPlayer } from '@/features/game/lib/round-view';
import { isAnswering } from '@/features/game/lib/steps/steps';
import { cn } from '@/lib/utils';

const answeredMark = ({ hasAnswered, isWaiting }: TvPlayer, isUpClose: boolean) => {
  if (isWaiting) {
    return 'arrive';
  }

  return (
    <>
      <span className="sr-only">{hasAnswered ? 'a répondu' : '…'}</span>
      {hasAnswered && (
        <Check
          aria-hidden
          className={cn(
            'absolute rounded-full border-2 bg-success stroke-4 p-0.5 text-success-foreground',
            isUpClose ? '-top-2.5 -right-2.5 size-5' : '-top-3.5 -right-3.5 size-7',
          )}
        />
      )}
    </>
  );
};

/** Who has answered, then what everyone answered and won. The scene of the TV already shows the gains. The mark sits on the corner, so nobody moves when a player answers. */
export function Scores({
  players,
  round,
  isUpClose = false,
}: {
  players: TvPlayer[];
  round: RoundView;
  /** On a remote page, where the scene is too small to read */
  isUpClose?: boolean;
}) {
  return (
    <ul
      aria-label="Scores"
      className={cn(
        'flex flex-wrap justify-center',
        isUpClose || !isAnswering(round) ? 'gap-2' : 'gap-3',
      )}
    >
      {players.map(player => (
        <li
          key={player.name}
          className={cn(
            'relative flex items-center border-2 font-semibold transition-colors',
            (isAnswering(round) ? player.hasAnswered : player.isRight && !isUpClose)
              ? 'bg-success text-success-foreground'
              : 'bg-card text-card-foreground',
            isUpClose
              ? 'min-w-0 gap-1.5 rounded-xl py-0.5 pr-2.5 pl-1'
              : 'gap-2 rounded-2xl py-1 pr-3 pl-2',
            !isUpClose && (isAnswering(round) ? 'text-3xl' : 'text-2xl'),
          )}
        >
          <HeadDrawing look={player.look} className={isUpClose ? 'size-6' : 'size-10'} />
          <span className="min-w-0">
            {player.name}{' '}
            {isAnswering(round) ? (
              answeredMark(player, isUpClose)
            ) : (
              <Result player={player} round={round} isUpClose={isUpClose} />
            )}
            {!player.isConnected && ' · déconnecté'}
          </span>
        </li>
      ))}
    </ul>
  );
}

function Result({
  player: { answer, gain, isRight, points },
  round,
  isUpClose,
}: {
  player: TvPlayer;
  round: RoundView;
  isUpClose: boolean;
}) {
  const isTyped = round.type !== 'choice';
  const isShownByScene = round.type === 'bluff' && !isUpClose;

  return (
    <>
      {isTyped && answer !== null && (
        <span className={cn((isShownByScene || answer === round.rightAnswer) && 'sr-only')}>
          :{' '}
          <span
            className={
              isUpClose ? 'wrap-break-word' : 'inline-block max-w-96 truncate align-bottom'
            }
          >
            {wordingOf(round, answer)}
          </span>
        </span>
      )}
      {round.isLast && !isUpClose && gain > 0 && (
        <span aria-hidden className="font-display">
          {` · ${gain / LAST_QUESTION_FACTOR} ×${LAST_QUESTION_FACTOR} = ${gain}`}
        </span>
      )}
      <span className="sr-only"> · </span>
      <span
        className={cn(
          gain > 0 && (isUpClose || (isTyped && !round.isLast)) ? 'ml-1' : 'sr-only',
          gain > 0 && 'rounded-full px-1.5 font-display',
          gain > 0 && (isRight ? 'bg-success text-success-foreground' : 'bg-sun'),
        )}
      >
        +{gain}
      </span>
      <span className="sr-only">{` · ${points} points`}</span>
    </>
  );
}
