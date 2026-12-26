import { Message } from '@/components/full-page-message';
import { Countdown } from '@/features/game/components/countdown';
import { DoubleBadge, DoubledGain, NextIsLast } from '@/features/game/components/last-question';
import { QuestionForm } from '@/features/game/components/question-form';
import { Ranking } from '@/features/game/components/ranking';
import { RefusedAnswers } from '@/features/game/components/refused-answers';
import { Scores } from '@/features/game/components/scores';
import { StartForm } from '@/features/game/components/start-form';
import type { ClientMessage } from '@/features/game/lib/messages';
import type { RoundView, TvPlayer } from '@/features/game/lib/round-view';
import type { PlayerView } from '@/features/game/lib/screen-view';
import {
  letterOf,
  ordinalOf,
  progressOf,
  resultTitle,
  wordingOf,
} from '@/features/game/lib/wording';
import { cn } from '@/lib/utils';

const podiumTitle = ({ isWaiting, name, place }: PlayerView) => {
  if (isWaiting) {
    return `Bienvenue, ${name} !`;
  }

  return place === 1 ? 'Tu as gagné !' : `Tu finis ${ordinalOf(place)} !`;
};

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
      <div className="flex flex-col items-center gap-6">
        <Message
          title={podiumTitle(player)}
          actions={
            player.canStart && <StartForm action="Rejouer" player={player} onSend={onSend} />
          }
        >
          {player.isWaiting ? 'Tu joues à la prochaine partie.' : `Tu as ${player.points} points.`}
        </Message>
        <Ranking title="Podium" players={players} />
      </div>
    );
  }

  if (step === 'ranking') {
    return (
      <div className="flex flex-col gap-4">
        <Ranking title="Classement" progress={progressOf(round)} players={players} hasGains />
        <NextIsLast round={round} />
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
      {player.isWaiting && (
        <p>
          Tu joues à la prochaine {isLast ? 'partie' : 'question'}. Regarde la partie en attendant.
        </p>
      )}
      {step === 'question' && !player.isWaiting && (
        <QuestionForm isCompact player={player} round={round} onSend={onSend} />
      )}
      {step === 'run' && (
        <p className="text-2xl font-display">
          {round.type === 'text' ? 'Les réponses sortent.' : 'Tout le monde court.'}
        </p>
      )}
      <div
        className={cn(
          'flex flex-col gap-3',
          step === 'reveal' && 'animate-in delay-1000 duration-500 fill-mode-both fade-in',
        )}
      >
        {step === 'reveal' && <Reveal player={player} round={round} onSend={onSend} />}
        {step !== 'run' && <Scores isUpClose players={players} round={round} />}
      </div>
    </div>
  );
}

function Reveal({
  player,
  round,
  onSend,
}: {
  player: PlayerView;
  round: RoundView;
  onSend: (message: ClientMessage) => void;
}) {
  const { rightAnswer, funFact } = round;

  return (
    <>
      {!player.isWaiting && <p className="text-3xl font-display">{resultTitle(player, round)}</p>}
      {round.isLast && player.gain > 0 && <DoubledGain gain={player.gain} />}
      {rightAnswer !== null && (
        <div className="rounded-2xl border-2 bg-success px-4 py-3 text-success-foreground shadow-block">
          <p className="text-xl font-display">
            {typeof rightAnswer === 'number' &&
              round.type === 'choice' &&
              `${letterOf(rightAnswer)} · `}
            {wordingOf(round, rightAnswer)}
          </p>
          <p className="mt-1 font-medium">{funFact}</p>
        </div>
      )}
      {player.refusedAnswers.length > 0 && (
        <RefusedAnswers
          answers={player.refusedAnswers}
          onAccept={answer => {
            onSend({ type: 'accept', answer });
          }}
        />
      )}
    </>
  );
}
