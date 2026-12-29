import type { ReactNode } from 'react';

import { Message } from '@/components/full-page-message';
import { Panel } from '@/components/panel';
import { Proposals } from '@/features/game/components/bluff/proposals';
import { NextQuestion } from '@/features/game/components/last-question';
import { Question } from '@/features/game/components/question';
import { Ranking } from '@/features/game/components/ranking';
import { GoOn } from '@/features/game/components/result/go-on';
import { PlayerResult } from '@/features/game/components/result/player-result';
import { RefusedAnswers } from '@/features/game/components/result/refused-answers';
import { useIsPast } from '@/features/game/components/result/use-is-past';
import { Scores } from '@/features/game/components/scores';
import type { AnswerValue } from '@/features/game/lib/answer';
import type { ClientMessage } from '@/features/game/lib/messages';
import type { RoundView, TvPlayer } from '@/features/game/lib/round-view';
import type { PlayerView } from '@/features/game/lib/screen-view';
import { progressOf, suspenseOf, typeset, wordingOf } from '@/features/game/lib/wording';
import { WINNER_TOLD_AT } from '@/features/stage/lib/podium';
import { cn } from '@/lib/utils';

/** What a remote player reads and does next to the stage, from the question to the podium. */
export function RemoteRound({
  hasStage,
  player,
  players,
  round,
  onSend,
}: {
  hasStage: boolean;
  player: PlayerView;
  players: TvPlayer[];
  round: RoundView;
  onSend: (message: ClientMessage) => void;
}) {
  const { step, text, isLast } = round;

  if (step === 'question' || step === 'vote') {
    return (
      <>
        <Question key={`${step} ${text}`} isCompact player={player} round={round} onSend={onSend} />
        <Scores isUpClose players={players} round={round} />
      </>
    );
  }

  if (step === 'run' || step === 'fall') {
    return (
      <div className="my-auto text-center">
        <p className="font-semibold text-muted-foreground">{progressOf(round)}</p>
        <h1 className="mt-1 text-xl/tight font-display text-balance">{typeset(text)}</h1>
        <p className={cn('text-3xl font-display', round.type === 'bluff' ? 'my-3' : 'mt-6')}>
          {suspenseOf(round)}
        </p>
        {round.type === 'bluff' && <Proposals key={step} players={players} round={round} />}
      </div>
    );
  }

  const board = {
    reveal: (
      <>
        <div className="flex flex-col gap-4 short:flex-col-reverse">
          <RightAnswer round={round} answer={player.answer} />
          <RefusedAnswers player={player} onSend={onSend} />
        </div>
        {round.type === 'bluff' && <Proposals players={players} round={round} />}
        <div className={cn(hasStage && 'flat:landscape:sr-only')}>
          <Scores isUpClose players={players} round={round} />
        </div>
      </>
    ),
    ranking: (
      <>
        <NextQuestion round={round} isCaptain={player.isCaptain} />
        <Ranking title="Classement" players={players} mine={player.name} hasGains />
      </>
    ),
    podium: <Ranking title="Podium" players={players} mine={player.name} />,
  }[step];

  return (
    <div
      key={text}
      className={cn(
        'flex flex-1 flex-col gap-4',
        step !== 'podium' && 'delay-500 duration-500 fill-mode-both fade-in motion-safe:animate-in',
      )}
    >
      {player.isWaiting ? (
        <>
          <Message
            title={typeset(`Bienvenue, ${player.name} !`)}
            actions={<GoOn player={player} onSend={onSend} />}
          >
            Tu joues à la prochaine {step === 'podium' || isLast ? 'partie' : 'question'}.
          </Message>
          {step === 'podium' ? <OnceToldWinner>{board}</OnceToldWinner> : board}
        </>
      ) : (
        <PlayerResult player={player} round={round} onSend={onSend}>
          {board}
        </PlayerResult>
      )}
    </div>
  );
}

function OnceToldWinner({ children }: { children: ReactNode }) {
  return useIsPast(WINNER_TOLD_AT) ? (
    <>{children}</>
  ) : (
    <p className="text-center text-3xl font-display">Et le gagnant est…</p>
  );
}

function RightAnswer({ round, answer }: { round: RoundView; answer: AnswerValue | null }) {
  const { text, rightAnswer, funFact } = round;

  return (
    rightAnswer !== null && (
      <Panel className="px-4 py-3 text-center">
        <h2 className="mb-1.5 text-sm font-semibold portrait:hidden short:hidden">
          {typeset(text)}
        </h2>
        <p className="text-sm font-medium">La bonne réponse :</p>
        <p className="text-2xl font-display">{wordingOf(round, rightAnswer)}</p>
        {answer !== null && answer !== rightAnswer && (
          <p>
            Ta réponse : <strong>{wordingOf(round, answer)}</strong>
          </p>
        )}
        <p className="mt-1 font-medium text-balance">
          {funFact === null ? null : typeset(funFact)}
        </p>
      </Panel>
    )
  );
}
