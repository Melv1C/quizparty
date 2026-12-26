import type { ReactNode } from 'react';

import { Panel } from '@/components/panel';
import { CharacterDrawing } from '@/features/character/components/drawings';
import { lookDuring } from '@/features/character/lib/gesture-look';
import { DoubledGain } from '@/features/game/components/last-question';
import type { ClientMessage } from '@/features/game/lib/messages';
import type { Gesture } from '@/features/game/lib/reactions';
import type { RoundView } from '@/features/game/lib/round-view';
import type { PlayerView } from '@/features/game/lib/screen-view';
import { ordinalOf, progressOf, wordingOf } from '@/features/game/lib/wording';
import { cn } from '@/lib/utils';

import { ReactionPad } from './reaction-pad';
import { RefusedAnswers } from './refused-answers';
import { Replay } from './replay';

const MOVES: Record<Gesture, string> = {
  dance: 'motion-safe:animate-dance',
  laugh: 'motion-safe:animate-laugh',
  clap: 'motion-safe:animate-clap',
  rage: 'motion-safe:animate-rage',
  cry: 'motion-safe:animate-cry',
  wave: 'motion-safe:animate-wave',
};

const PODIUM_HEIGHTS = ['h-24', 'h-18', 'h-14', 'h-11'];

const resultTitle = ({ gain, answer }: PlayerView) => {
  if (gain > 0) {
    return 'Bien joué !';
  }

  return answer === null ? 'Tu n’as pas répondu !' : 'Raté !';
};

/** What a player reads and does on their own screen from the reveal to the podium: their result, then their reactions. */
export function PlayerResult({
  player,
  round,
  children,
  onSend,
}: {
  player: PlayerView;
  round: RoundView;
  /** On a remote page: what the TV shows the others, in place of the details */
  children?: ReactNode;
  onSend: (message: ClientMessage) => void;
}) {
  const isOver = round.step === 'podium';
  const isCompact = children !== undefined;

  return (
    <>
      <div className="my-auto flex flex-col gap-4">
        {isOver ? (
          <Podium player={player} isCompact={isCompact} />
        ) : (
          <Summary player={player} round={round} isCompact={isCompact} />
        )}
        {player.refusedAnswers.length > 0 && (
          <RefusedAnswers
            answers={player.refusedAnswers}
            onAccept={answer => {
              onSend({ type: 'accept', answer });
            }}
          />
        )}
        {player.canStart && <Replay player={player} onSend={onSend} />}
        {children ?? (!isOver && <Details player={player} round={round} />)}
      </div>
      <ReactionPad player={player} round={round} isCompact={isCompact} onSend={onSend} />
    </>
  );
}

function Character({
  player: { look, gesture },
  isHappy,
  className,
}: {
  player: PlayerView;
  isHappy: boolean;
  className: string;
}) {
  return (
    <div
      className={cn(
        'shrink-0',
        gesture === null ? isHappy && 'motion-safe:animate-hop' : MOVES[gesture.gesture],
      )}
    >
      <CharacterDrawing look={lookDuring(look, gesture?.gesture)} className={className} />
    </div>
  );
}

function Podium({ player, isCompact }: { player: PlayerView; isCompact: boolean }) {
  const { place, points } = player;

  const title = (
    <>
      <h1 className="text-4xl/none font-display">
        {place === 1 ? 'Tu as gagné !' : `Tu finis ${ordinalOf(place)} !`}
      </h1>
      <p className="mt-2 text-lg font-medium text-muted-foreground">Tu as {points} points.</p>
    </>
  );

  if (isCompact) {
    return (
      <div className="flex items-center gap-5">
        <Character player={player} isHappy={place === 1} className="h-24" />
        <div>{title}</div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-6 text-center short:gap-3">
      <div>{title}</div>
      <div className="flex flex-col items-center">
        <Character player={player} isHappy={place === 1} className="h-32 short:h-24" />
        <div
          aria-hidden
          className={cn(
            '-mt-2 flex w-40 items-center justify-center rounded-2xl border-3 bg-card text-3xl font-display shadow-platform',
            PODIUM_HEIGHTS[Math.min(place, PODIUM_HEIGHTS.length) - 1],
          )}
        >
          {ordinalOf(place)}
        </div>
      </div>
    </div>
  );
}

function Summary({
  player,
  round,
  isCompact,
}: {
  player: PlayerView;
  round: RoundView;
  isCompact: boolean;
}) {
  const { gain } = player;

  return (
    <div className="flex items-center gap-5">
      <Character
        player={player}
        isHappy={gain > 0}
        className={isCompact ? 'h-24' : 'h-32 short:h-24'}
      />
      <div className="min-w-0 flex-1">
        <p className="font-semibold text-muted-foreground">{progressOf(round)}</p>
        <h1 className={cn('leading-none font-display', isCompact ? 'text-3xl' : 'text-4xl')}>
          {resultTitle(player)}
        </h1>
        {gain > 0 &&
          (round.isLast ? (
            <DoubledGain gain={gain} />
          ) : (
            <p className={cn('mt-1 font-display', isCompact ? 'text-xl' : 'text-2xl')}>
              <span className={cn('tabular-nums', isCompact ? 'text-4xl' : 'text-5xl')}>
                +{gain}
              </span>{' '}
              points
            </p>
          ))}
      </div>
    </div>
  );
}

function Details({
  player: { answer, points, place },
  round,
}: {
  player: PlayerView;
  round: RoundView;
}) {
  const { type, rightAnswer, step } = round;

  return (
    <Panel className="flex flex-col gap-1 px-4 py-3 text-lg/snug wrap-break-word">
      {rightAnswer !== null && (
        <p>
          La bonne réponse : <strong>{wordingOf(round, rightAnswer)}</strong>
        </p>
      )}
      {type !== 'choice' && answer !== null && (
        <p>
          Ta réponse : <strong>{wordingOf(round, answer)}</strong>
        </p>
      )}
      <p>
        Ton total : <strong>{points} points</strong>
        {step === 'ranking' && ` (${ordinalOf(place)})`}
      </p>
    </Panel>
  );
}
