import { Panel } from '@/components/panel';
import { DoubledGain } from '@/features/game/components/last-question';
import { pointsOf } from '@/features/game/lib/number';
import type { RoundView } from '@/features/game/lib/round-view';
import type { PlayerView } from '@/features/game/lib/screen-view';
import { progressOf, wordingOf } from '@/features/game/lib/wording';
import { cn } from '@/lib/utils';

import { ReactingCharacter } from './reacting-character';
import { resultTitle, trapTitle } from './titles';

/** What a player won with this question, and in front of the TV, the answers. */
export function Summary({
  player,
  round,
  isCompact,
}: {
  player: PlayerView;
  round: RoundView;
  isCompact: boolean;
}) {
  const { gain, isRight } = player;
  const trapped = trapTitle(player);

  return (
    <>
      <div className="flex items-center gap-5">
        <ReactingCharacter
          player={player}
          mood={isRight ? 'happy' : 'sad'}
          className={isCompact ? 'h-24 short:landscape:h-18' : 'h-32 short:h-24'}
        />
        <div className="min-w-0 flex-1 duration-300 zoom-in-90 motion-safe:animate-in">
          <p className="font-semibold text-muted-foreground">
            {round.isLast ? 'Dernière question' : progressOf(round)}
          </p>
          <h1 className={cn('leading-none font-display', isCompact ? 'text-3xl' : 'text-4xl')}>
            {resultTitle(player)}
          </h1>
          {gain > 0 &&
            (round.isLast ? (
              <DoubledGain gain={gain} />
            ) : (
              <p className={cn('mt-1 font-display', isCompact ? 'text-xl' : 'text-2xl')}>
                <span
                  className={cn(
                    'tabular-nums',
                    isCompact ? 'text-4xl short:landscape:text-3xl/none' : 'text-5xl',
                  )}
                >
                  +{gain}
                </span>{' '}
                {gain < 2 ? 'point' : 'points'}
              </p>
            ))}
        </div>
      </div>
      {trapped !== null && <p className="text-center text-lg font-semibold">{trapped}</p>}
      {!isCompact && <Details player={player} round={round} />}
    </>
  );
}

function Details({ player: { answer, points }, round }: { player: PlayerView; round: RoundView }) {
  const { rightAnswer } = round;
  const hasOtherAnswer = answer !== null && answer !== rightAnswer;

  return (
    <Panel className="flex flex-col gap-1.5 px-4 py-2.5 wrap-break-word">
      {rightAnswer !== null && (
        <p className="font-medium">
          La bonne réponse :{' '}
          <strong className="block text-2xl/tight font-display">
            {wordingOf(round, rightAnswer)}
          </strong>
        </p>
      )}
      {hasOtherAnswer && (
        <p className="font-medium">
          Ta réponse : <strong>{wordingOf(round, answer)}</strong>
        </p>
      )}
      <p className="border-t-2 border-secondary pt-1.5 font-medium">
        Ton total : <strong>{pointsOf(points)}</strong>
      </p>
    </Panel>
  );
}
