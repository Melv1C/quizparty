import { CharacterDrawing } from '@/features/character/components/drawings';
import { lookDuring } from '@/features/character/lib/gesture-look';
import { DoubledGain } from '@/features/game/components/last-question';
import type { ClientMessage } from '@/features/game/lib/messages';
import type { Gesture } from '@/features/game/lib/reactions';
import type { RoundView } from '@/features/game/lib/round-view';
import type { PlayerView } from '@/features/game/lib/screen-view';
import { ordinalOf, progressOf, resultTitle, wordingOf } from '@/features/game/lib/wording';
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

/** What a player reads and does on their own screen from the reveal to the podium: their result in short, then their reactions. */
export function PlayerResult({
  player,
  round,
  onSend,
}: {
  player: PlayerView;
  round: RoundView;
  onSend: (message: ClientMessage) => void;
}) {
  return (
    <>
      <Summary player={player} round={round} />
      {player.refusedAnswers.length > 0 && (
        <RefusedAnswers
          answers={player.refusedAnswers}
          onAccept={answer => {
            onSend({ type: 'accept', answer });
          }}
        />
      )}
      <ReactionPad player={player} round={round} onSend={onSend} />
      {player.canStart && <Replay player={player} onSend={onSend} />}
    </>
  );
}

function Summary({ player, round }: { player: PlayerView; round: RoundView }) {
  const { look, gesture, place, points, gain } = player;
  const isOver = round.step === 'podium';
  const isHappy = isOver ? place === 1 : gain > 0;

  return (
    <div className="flex items-center gap-4 text-left">
      <div
        className={cn(
          'shrink-0',
          gesture === null ? isHappy && 'motion-safe:animate-hop' : MOVES[gesture.gesture],
        )}
      >
        <CharacterDrawing look={lookDuring(look, gesture?.gesture)} size="small" />
      </div>
      <div className="min-w-0 flex-1">
        {isOver ? (
          <>
            <h1 className="text-3xl leading-none font-display">
              {place === 1 ? 'Tu as gagné !' : `Tu finis ${ordinalOf(place)} !`}
            </h1>
            <p className="mt-1.5 text-sm text-muted-foreground">Tu as {points} points.</p>
          </>
        ) : (
          <>
            <p className="text-sm font-semibold text-muted-foreground">{progressOf(round)}</p>
            <h1 className="text-3xl leading-none font-display">{resultTitle(player, round)}</h1>
            <p className="mt-1.5 text-sm wrap-break-word text-muted-foreground">
              <Answers player={player} round={round} />
              Tu as {points} points.
            </p>
            {round.isLast && gain > 0 && <DoubledGain gain={gain} />}
          </>
        )}
      </div>
    </div>
  );
}

function Answers({ player: { answer }, round }: { player: PlayerView; round: RoundView }) {
  const { type, rightAnswer } = round;

  return (
    <>
      {rightAnswer !== null && `La bonne réponse : ${wordingOf(round, rightAnswer)}. `}
      {type !== 'choice' && answer !== null && `Ta réponse : ${wordingOf(round, answer)}. `}
    </>
  );
}
