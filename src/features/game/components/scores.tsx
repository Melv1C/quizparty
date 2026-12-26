import { HeadDrawing } from '@/features/character/components/drawings';
import { formatNumber } from '@/features/game/lib/number';
import {
  LAST_QUESTION_FACTOR,
  type RoundView,
  type TvPlayer,
} from '@/features/game/lib/round-view';
import { cn } from '@/lib/utils';

const answeredMark = ({ hasAnswered, isWaiting }: TvPlayer) => {
  if (isWaiting) {
    return 'arrive';
  }

  return hasAnswered ? (
    <>
      <span className="sr-only">a répondu</span> ✓
    </>
  ) : (
    <span className="sr-only">…</span>
  );
};

/** Who has answered, then what everyone answered and won. The scene of the TV already shows the gains. */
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
      className={cn('flex flex-wrap justify-center', isUpClose ? 'gap-2' : 'gap-3')}
    >
      {players.map(player => (
        <li
          key={player.name}
          className={cn(
            'flex items-center border-2 font-semibold transition-colors',
            round.step === 'question' && player.hasAnswered
              ? 'bg-success text-success-foreground'
              : 'bg-card text-card-foreground',
            isUpClose
              ? 'min-w-0 gap-1.5 rounded-xl py-0.5 pr-2.5 pl-1'
              : 'gap-2 rounded-2xl py-1 pr-4 pl-2 text-2xl',
          )}
        >
          <HeadDrawing look={player.look} className={isUpClose ? 'size-6' : 'size-10'} />
          <span className="min-w-0">
            {player.name}{' '}
            {round.step === 'question' ? (
              answeredMark(player)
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
  player: { answer, gain, points },
  round: { type, isLast },
  isUpClose,
}: {
  player: TvPlayer;
  round: RoundView;
  isUpClose: boolean;
}) {
  return (
    <>
      {type !== 'choice' && answer !== null && (
        <>
          {type === 'text' && ': '}
          <span
            className={
              isUpClose ? 'wrap-break-word' : 'inline-block max-w-56 truncate align-bottom'
            }
          >
            {typeof answer === 'number' ? formatNumber(answer) : answer}
          </span>
        </>
      )}
      {isLast && !isUpClose && gain > 0 && (
        <span aria-hidden className="font-display text-primary">
          {` · ${gain / LAST_QUESTION_FACTOR} ×${LAST_QUESTION_FACTOR}`}
        </span>
      )}
      <span
        className={cn(!isUpClose && 'sr-only', gain > 0 && 'text-primary')}
      >{` · +${gain}`}</span>
      <span className="sr-only">{` · ${points} points`}</span>
    </>
  );
}
