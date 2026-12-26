import { FullPageMessage } from '@/components/full-page-message';
import { CharacterDrawing } from '@/features/character/components/drawings';
import type { Look } from '@/features/character/lib/look';
import type { ClientMessage } from '@/features/game/lib/messages';
import type { RoundView } from '@/features/game/lib/round-view';
import type { PlayerView } from '@/features/game/lib/screen-view';
import { sharedScreen } from '@/features/game/lib/shared-screen';
import {
  LAST_QUESTION,
  ordinalOf,
  progressOf,
  resultTitle,
  wordingOf,
} from '@/features/game/lib/wording';
import { cn } from '@/lib/utils';

import { Countdown } from './countdown';
import { QuestionForm } from './question-form';
import { RefusedAnswers } from './refused-answers';
import { StartForm } from './start-form';

/** A question on a phone: the answer, then the wait, then this player's result, up to the podium. */
export function PhoneRound({
  player,
  round,
  onSend,
}: {
  player: PlayerView;
  round: RoundView;
  onSend: (message: ClientMessage) => void;
}) {
  if (round.step === 'run') {
    return (
      <FullPageMessage
        title={`Regarde ${sharedScreen(player)} !`}
        picture={
          <>
            <Progress round={round} />
            <MovingCharacter look={player.look} move="run" />
          </>
        }
      >
        {round.type === 'text' ? 'Les réponses sortent.' : 'Tout le monde court.'}
      </FullPageMessage>
    );
  }

  if (round.step === 'podium') {
    return (
      <FullPageMessage
        picture={<MovingCharacter look={player.look} move={player.place === 1 ? 'hop' : 'stand'} />}
        title={player.place === 1 ? 'Tu as gagné !' : `Tu finis ${ordinalOf(player.place)} !`}
        actions={player.canStart && <StartForm action="Rejouer" player={player} onSend={onSend} />}
      >
        Tu as {player.points} points.
      </FullPageMessage>
    );
  }

  if (round.rightAnswer !== null) {
    return (
      <FullPageMessage
        title={resultTitle(player)}
        picture={
          <>
            <Progress round={round} />
            <MovingCharacter look={player.look} move={player.gain > 0 ? 'hop' : 'tumble'} />
          </>
        }
        actions={
          player.refusedAnswers.length > 0 ? (
            <RefusedAnswers
              answers={player.refusedAnswers}
              onAccept={answer => {
                onSend({ type: 'accept', answer });
              }}
            />
          ) : undefined
        }
      >
        La bonne réponse : {wordingOf(round, round.rightAnswer)}.{' '}
        {round.type !== 'choice' &&
          player.answer !== null &&
          `Ta réponse : ${wordingOf(round, player.answer)}. `}
        Tu as {player.points} points.
      </FullPageMessage>
    );
  }

  return (
    <main
      key={round.text}
      className="mx-auto flex min-h-dvh max-w-sm flex-col justify-center gap-6 px-6 py-16"
    >
      {round.isLast && <p className="text-center font-display text-balance">{LAST_QUESTION}</p>}
      <div className="flex items-center gap-3">
        <div className="flex-1">
          <Progress round={round} />
        </div>
        <p className="text-5xl">
          <Countdown timeLeft={round.timeLeft} isPaused={round.isPaused} />
        </p>
        <div className="flex-1" />
      </div>
      <h1 className="text-center text-2xl font-display">{round.text}</h1>
      <QuestionForm player={player} round={round} onSend={onSend} />
    </main>
  );
}

function Progress({ round }: { round: RoundView }) {
  return <p className="text-sm font-semibold text-muted-foreground">{progressOf(round)}</p>;
}

const MOVES = {
  stand: '',
  run: 'motion-safe:animate-run',
  hop: 'motion-safe:animate-hop',
  tumble: 'motion-safe:animate-tumble',
};

function MovingCharacter({ look, move }: { look: Look; move: keyof typeof MOVES }) {
  return (
    <div className={cn('mb-8 flex justify-center', MOVES[move])}>
      <CharacterDrawing look={look} />
    </div>
  );
}
