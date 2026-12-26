import { FullPageMessage } from '@/components/full-page-message';
import { CharacterDrawing } from '@/features/character/components/drawings';
import type { ClientMessage } from '@/features/game/lib/messages';
import type { RoundView } from '@/features/game/lib/round-view';
import type { PlayerView } from '@/features/game/lib/screen-view';
import { sharedScreen } from '@/features/game/lib/shared-screen';
import { progressOf } from '@/features/game/lib/wording';

import { Countdown } from './countdown';
import { DoubleBadge } from './last-question';
import { QuestionForm } from './question-form';
import { PlayerResult } from './result/player-result';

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
            <div className="mb-8 flex justify-center motion-safe:animate-run">
              <CharacterDrawing look={player.look} />
            </div>
          </>
        }
      >
        {round.type === 'text' ? 'Les réponses sortent.' : 'Tout le monde court.'}
      </FullPageMessage>
    );
  }

  if (round.step !== 'question') {
    return (
      <main className="mx-auto flex min-h-dvh max-w-sm flex-col justify-center gap-4 px-4 py-16">
        <PlayerResult player={player} round={round} onSend={onSend} />
      </main>
    );
  }

  return (
    <main
      key={round.text}
      className="mx-auto flex min-h-dvh max-w-sm flex-col justify-center gap-6 px-6 py-16"
    >
      {round.isLast ? <LastQuestion round={round} /> : <Question round={round} />}
      <QuestionForm player={player} round={round} onSend={onSend} />
    </main>
  );
}

function Question({ round }: { round: RoundView }) {
  return (
    <>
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
    </>
  );
}

function LastQuestion({ round }: { round: RoundView }) {
  return (
    <div className="relative rounded-3xl border-4 bg-card px-5 pt-14 pb-5 text-center shadow-block">
      <DoubleBadge className="absolute -top-8 -left-3 size-20 text-4xl" />
      <p className="absolute top-3 right-5 text-4xl">
        <Countdown timeLeft={round.timeLeft} isPaused={round.isPaused} />
      </p>
      <Progress round={round} />
      <h1 className="mt-1 text-2xl font-display">{round.text}</h1>
    </div>
  );
}

function Progress({ round }: { round: RoundView }) {
  return <p className="text-sm font-semibold text-muted-foreground">{progressOf(round)}</p>;
}
