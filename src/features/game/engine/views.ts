import type { ServerMessage } from '@/features/game/lib/messages';
import type { StageView } from '@/features/game/lib/screen-view';
import { isAnswering, isRevealed } from '@/features/game/lib/steps/steps';

import { ownLieOf, trappedBy } from './bluff/lies';
import { acceptableAnswersOf } from './captain';
import { timeLeft } from './clock';
import { isCaptain, type Game, type Round } from './game';
import { rankingOf } from './ranking';
import { canReact, reactionsOf } from './reactions';
import { reportOf } from './report';
import { canStart } from './round';
import { rulesOf } from './rules/rules-of';
import { gainOf, wasRight, worthOf } from './score';
import { takenColours } from './wardrobe';

const isKnownOnStage = (round: Round) => round.step === 'fall' || isRevealed(round);

const roundView = (round: Round, now: number, isRightKnown = isRevealed(round)) => {
  const { step, question, fullTime, position, upcoming } = round;

  return rulesOf(round).viewOf(
    {
      step,
      text: question.text,
      timeLeft: timeLeft(round, now),
      fullTime,
      isPaused: round.pausedAt !== null,
      explanation: isRevealed(round) ? question.explanation : null,
      position,
      total: position + upcoming.length,
      isLast: upcoming.length === 0,
    },
    isRightKnown,
  );
};

const bluffView = (round: Round | null, secret: string) => {
  if (round?.question.type !== 'bluff') {
    return null;
  }

  const ownLie = ownLieOf(round, secret);

  return {
    takenLie: round.takenLies.get(secret) ?? null,
    ownLie,
    trapped: ownLie !== null && isRevealed(round) ? trappedBy(round, secret) : null,
  };
};

const isWaiting = (round: Round | null, secret: string) =>
  round !== null && !round.answers.has(secret);

const fasterThan = (round: Round | null, secret: string) => {
  const own = round?.answers.get(secret) ?? null;

  return round === null || own === null
    ? 0
    : [...round.answers.values()].filter(other => other !== null && other.timeLeft > own.timeLeft)
        .length;
};

const stageRound = (round: Round | null, now: number) =>
  round === null ? null : roundView(round, now, isKnownOnStage(round));

function stageView(game: Game, now: number) {
  const { players, world, round } = game;
  const ranking = rankingOf(game);

  return {
    world,
    players: players.map(({ secret, name, look, points, leftAt }) => {
      const { place, placeBefore, move } = ranking(secret);
      const answer = round?.answers.get(secret) ?? null;
      const { gesture, line } = reactionsOf(round, secret, now);

      return {
        name,
        look,
        points,
        isConnected: leftAt === null,
        isWaiting: isWaiting(round, secret),
        hasAnswered: answer !== null,
        answer: round === null || isAnswering(round) ? null : (answer?.value ?? null),
        faster: fasterThan(round, secret),
        gain: round !== null && isKnownOnStage(round) ? worthOf(round, secret) : 0,
        isRight: wasRight(round, secret),
        place,
        placeBefore,
        move,
        gesture,
        line,
      };
    }),
  } satisfies StageView;
}

/** What the TV sees: an answer appears once the characters move, and who is right once they fall. */
export function tvView(game: Game, now: number) {
  const { code, tvSecret, round } = game;

  return {
    type: 'tv',
    code,
    secret: tvSecret,
    ...stageView(game, now),
    round: stageRound(round, now),
  } satisfies ServerMessage;
}

const captainView = (game: Game, secret: string) => {
  const { settings, lengths, round, players } = game;

  return {
    canStart: canStart(game),
    settings,
    lengths: [...lengths],
    refusedAnswers: acceptableAnswersOf(round),
    kickable: players.filter(other => other.secret !== secret).map(({ name }) => name),
  };
};

/** What a player sees on their own screen. In front of the TV, they learn their result once the TV has shown it. */
export function playerView(game: Game, secret: string, now: number) {
  const { code, hasTv, players, kicked, round } = game;

  if (kicked.includes(secret)) {
    return { type: 'kicked' } satisfies ServerMessage;
  }

  const player = players.find(other => other.secret === secret);

  if (player === undefined) {
    return { type: 'left' } satisfies ServerMessage;
  }

  const { gesture, line } = reactionsOf(round, secret, now);

  return {
    type: 'player',
    code,
    hasTv,
    name: player.name,
    look: player.look,
    takenColours: takenColours(game, secret),
    secret,
    captain: isCaptain(game, secret) ? captainView(game, secret) : null,
    pickedWorld: game.pickedWorld,
    isWaiting: isWaiting(round, secret),
    points: player.points,
    place: rankingOf(game)(secret).place,
    answer: round?.answers.get(secret)?.value ?? null,
    gain: gainOf(round, secret),
    isRight: wasRight(round, secret),
    bluff: bluffView(round, secret),
    canReact: canReact(round, secret, now),
    gesture,
    line,
    report: reportOf(round, secret),
    round: round === null ? null : roundView(round, now),
  } satisfies ServerMessage;
}

/** What a remote player sees: their own screen, and the stage beside it. */
export function remoteView(game: Game, secret: string, now: number) {
  const view = playerView(game, secret, now);

  return view.type === 'player'
    ? ({
        ...view,
        round: stageRound(game.round, now),
        stage: stageView(game, now),
      } satisfies ServerMessage)
    : view;
}
