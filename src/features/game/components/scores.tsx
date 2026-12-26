import { formatNumber } from '@/features/game/lib/number';
import type { RoundView, TvPlayer } from '@/features/game/lib/round-view';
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
    '…'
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
            'border-2 bg-card font-semibold',
            isUpClose ? 'min-w-0 rounded-xl px-2.5 py-0.5' : 'rounded-2xl px-4 py-1.5 text-2xl',
          )}
        >
          {player.name}{' '}
          {round.step === 'question' ? (
            answeredMark(player)
          ) : (
            <Result player={player} type={round.type} isUpClose={isUpClose} />
          )}
          {!player.isConnected && <span className="text-muted-foreground"> · déconnecté</span>}
        </li>
      ))}
    </ul>
  );
}

function Result({
  player: { answer, gain, points },
  type,
  isUpClose,
}: {
  player: TvPlayer;
  type: RoundView['type'];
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
      <span className={isUpClose ? 'text-primary' : 'sr-only'}>{` · +${gain}`}</span>
      <span className="sr-only">{` · ${points} points`}</span>
    </>
  );
}
