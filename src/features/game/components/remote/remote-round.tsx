import { Message } from '@/components/full-page-message';
import { Panel } from '@/components/panel';
import { CaptainGoesOn, NextIsLast } from '@/features/game/components/last-question';
import { Question } from '@/features/game/components/question';
import { Ranking } from '@/features/game/components/ranking';
import { GoOn } from '@/features/game/components/result/go-on';
import { PlayerResult } from '@/features/game/components/result/player-result';
import { Scores } from '@/features/game/components/scores';
import type { AnswerValue } from '@/features/game/lib/answer';
import type { ClientMessage } from '@/features/game/lib/messages';
import type { RoundView, TvPlayer } from '@/features/game/lib/round-view';
import type { PlayerView } from '@/features/game/lib/screen-view';
import { letterOf, progressOf, suspenseOf, typeset, wordingOf } from '@/features/game/lib/wording';
import { cn } from '@/lib/utils';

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
  const { step, text, isLast } = round;

  if (step === 'question') {
    return (
      <>
        <Question key={text} isCompact player={player} round={round} onSend={onSend} />
        <Scores isUpClose players={players} round={round} />
      </>
    );
  }

  if (step === 'run' || step === 'fall') {
    return (
      <div className="my-auto text-center">
        <p className="font-semibold text-muted-foreground">{progressOf(round)}</p>
        <h1 className="mt-1 text-xl/tight font-display text-balance">{typeset(text)}</h1>
        <p className="mt-6 text-3xl font-display">{suspenseOf(round)}</p>
      </div>
    );
  }

  const board = {
    reveal: (
      <>
        <RightAnswer round={round} answer={player.answer} />
        <Scores isUpClose players={players} round={round} />
      </>
    ),
    ranking: (
      <>
        <Ranking title="Classement" players={players} mine={player.name} hasGains />
        <NextIsLast round={round} />
        {!player.isCaptain && <CaptainGoesOn />}
      </>
    ),
    podium: <Ranking title="Podium" players={players} mine={player.name} />,
  }[step];

  return (
    <div
      key={text}
      className={cn(
        'flex flex-1 flex-col gap-4',
        step !== 'podium' && 'animate-in delay-500 duration-500 fill-mode-both fade-in',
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
          {board}
        </>
      ) : (
        <PlayerResult player={player} round={round} onSend={onSend}>
          {board}
        </PlayerResult>
      )}
    </div>
  );
}

function RightAnswer({ round, answer }: { round: RoundView; answer: AnswerValue | null }) {
  const { text, rightAnswer, funFact } = round;

  return (
    rightAnswer !== null && (
      <Panel className="px-4 py-3 text-center">
        <h2 className="text-sm font-semibold">{typeset(text)}</h2>
        <p className="mt-1 text-2xl font-display">
          {typeof rightAnswer === 'number' &&
            round.type === 'choice' &&
            `${letterOf(rightAnswer)} · `}
          {wordingOf(round, rightAnswer)}
        </p>
        {round.type !== 'choice' && answer !== null && (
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
