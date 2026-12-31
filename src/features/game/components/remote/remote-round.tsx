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
import { Scores } from '@/features/game/components/scores';
import type { AnswerValue } from '@/features/game/lib/answer';
import { wordingOf } from '@/features/game/lib/answer-wording';
import type { ClientMessage } from '@/features/game/lib/messages';
import type { RoundView, TvPlayer } from '@/features/game/lib/round-view';
import type { PlayerView } from '@/features/game/lib/screen-view';
import { WINNER_TOLD_AT } from '@/features/game/lib/steps/drops';
import { momentKeyOf } from '@/features/game/lib/steps/moment';
import { isAnswering, isSuspense } from '@/features/game/lib/steps/steps';
import { useIsPast } from '@/features/game/lib/use-is-past';
import {
  joinsNext,
  progressOf,
  suspenseOf,
  typeset,
  WINNER_TEASER,
} from '@/features/game/lib/wording';
import { cn } from '@/lib/utils';

interface RemoteRoundProps {
  hasStage: boolean;
  player: PlayerView;
  players: TvPlayer[];
  round: RoundView;
  onSend: (message: ClientMessage) => void;
}

export function RemoteRound({ hasStage, player, players, round, onSend }: RemoteRoundProps) {
  const { step, text } = round;

  if (isAnswering(round)) {
    return (
      <>
        <Question
          key={momentKeyOf(round)}
          isCompact
          player={player}
          round={round}
          onSend={onSend}
        />
        <Scores isUpClose players={players} round={round} />
      </>
    );
  }

  if (isSuspense(round)) {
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

  const board = (
    <Board hasStage={hasStage} player={player} players={players} round={round} onSend={onSend} />
  );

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
            {joinsNext(round)}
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

function Board({ hasStage, player, players, round, onSend }: RemoteRoundProps) {
  if (round.step === 'podium') {
    return <Ranking title="Podium" players={players} mine={player.name} />;
  }

  if (round.step === 'ranking') {
    return (
      <>
        <NextQuestion round={round} isCaptain={player.captain !== null} />
        <Ranking title="Classement" players={players} mine={player.name} hasGains />
      </>
    );
  }

  return (
    <>
      <div className="flex flex-col gap-4 short:flex-col-reverse">
        <RightAnswer round={round} answer={player.answer} />
        <RefusedAnswers captain={player.captain} onSend={onSend} />
      </div>
      {round.type === 'bluff' && <Proposals players={players} round={round} />}
      <div className={cn(hasStage && 'flat:landscape:sr-only')}>
        <Scores isUpClose players={players} round={round} />
      </div>
    </>
  );
}

function OnceToldWinner({ children }: { children: ReactNode }) {
  return useIsPast(WINNER_TOLD_AT) ? (
    <>{children}</>
  ) : (
    <p className="text-center text-3xl font-display">{WINNER_TEASER}</p>
  );
}

function RightAnswer({ round, answer }: { round: RoundView; answer: AnswerValue | null }) {
  const { text, rightAnswer, explanation } = round;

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
          {explanation === null ? null : typeset(explanation)}
        </p>
      </Panel>
    )
  );
}
