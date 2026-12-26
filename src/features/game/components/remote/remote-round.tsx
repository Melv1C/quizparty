import { Message } from '@/components/full-page-message';
import { Countdown } from '@/features/game/components/countdown';
import { DoubleBadge, NextIsLast } from '@/features/game/components/last-question';
import { QuestionForm } from '@/features/game/components/question-form';
import { Ranking } from '@/features/game/components/ranking';
import { PlayerResult } from '@/features/game/components/result/player-result';
import { Replay } from '@/features/game/components/result/replay';
import { Scores } from '@/features/game/components/scores';
import type { ClientMessage } from '@/features/game/lib/messages';
import type { RoundView, TvPlayer } from '@/features/game/lib/round-view';
import type { PlayerView } from '@/features/game/lib/screen-view';
import { letterOf, progressOf, wordingOf } from '@/features/game/lib/wording';

/** What a remote player reads and does next to the stage, from the question to the podium. */
export function RemoteRound({
  player,
  players,
  round,
  onSend,
}: {
  player: PlayerView;
  players: TvPlayer[];
  round: RoundView;
  onSend: (message: ClientMessage) => void;
}) {
  const { step, text, timeLeft, isPaused, isLast } = round;

  if (step === 'podium') {
    return (
      <div className="flex flex-1 flex-col gap-4">
        {player.isWaiting ? (
          <Message
            title={`Bienvenue, ${player.name} !`}
            actions={player.canStart && <Replay player={player} onSend={onSend} />}
          >
            Tu joues à la prochaine partie.
          </Message>
        ) : (
          <PlayerResult player={player} round={round} onSend={onSend} />
        )}
        <Ranking title="Podium" players={players} />
      </div>
    );
  }

  if (step === 'reveal' || step === 'ranking') {
    return (
      <div
        key={text}
        className="flex flex-1 animate-in flex-col gap-4 delay-1000 duration-500 fill-mode-both fade-in"
      >
        {player.isWaiting ? (
          <Waiting round={round} />
        ) : (
          <PlayerResult player={player} round={round} onSend={onSend} />
        )}
        {step === 'reveal' ? (
          <>
            <RightAnswer round={round} />
            <Scores isUpClose players={players} round={round} />
          </>
        ) : (
          <>
            <Ranking title="Classement" players={players} hasGains />
            <NextIsLast round={round} />
          </>
        )}
      </div>
    );
  }

  return (
    <div key={text} className="flex flex-col gap-3 text-center">
      <div className="flex items-center justify-center gap-3">
        {isLast && <DoubleBadge className="size-12 text-xl" />}
        <p className="text-sm font-semibold text-muted-foreground">{progressOf(round)}</p>
        {step === 'question' && (
          <p className="text-4xl/none">
            <Countdown timeLeft={timeLeft} isPaused={isPaused} />
          </p>
        )}
      </div>
      <h1 className="text-xl/tight font-display">{text}</h1>
      {player.isWaiting && <Waiting round={round} />}
      {step === 'question' && !player.isWaiting && (
        <QuestionForm isCompact player={player} round={round} onSend={onSend} />
      )}
      {step === 'run' ? (
        <p className="text-2xl font-display">
          {round.type === 'text' ? 'Les réponses sortent.' : 'Tout le monde court.'}
        </p>
      ) : (
        <Scores isUpClose players={players} round={round} />
      )}
    </div>
  );
}

function Waiting({ round: { isLast } }: { round: RoundView }) {
  return (
    <p className="text-center">
      Tu joues à la prochaine {isLast ? 'partie' : 'question'}. Regarde la partie en attendant.
    </p>
  );
}

function RightAnswer({ round }: { round: RoundView }) {
  const { text, rightAnswer, funFact } = round;

  return (
    rightAnswer !== null && (
      <div className="rounded-2xl border-2 bg-success px-4 py-3 text-center text-success-foreground shadow-block">
        <h2 className="text-sm font-semibold">{text}</h2>
        <p className="mt-1 text-xl font-display">
          {typeof rightAnswer === 'number' &&
            round.type === 'choice' &&
            `${letterOf(rightAnswer)} · `}
          {wordingOf(round, rightAnswer)}
        </p>
        <p className="mt-1 font-medium">{funFact}</p>
      </div>
    )
  );
}
