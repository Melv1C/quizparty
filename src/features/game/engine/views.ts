import { isAnswering } from '@/features/game/lib/entered-step';
import type { ServerMessage } from '@/features/game/lib/messages';
import type { RoundView } from '@/features/game/lib/round-view';
import type { StageView } from '@/features/game/lib/screen-view';

import { ownLieOf } from './bluff/lies';
import { trappedBy } from './bluff/votes';
import { timeLeft } from './clock';
import { isCaptain, isRevealed, type Game, type Round } from './game';
import { rankingOf } from './ranking';
import { canReact, reactionsOf } from './reactions';
import { reportOf } from './report';
import { canStart } from './round';
import { gainOf, refusedAnswersOf, wasRight, worthOf } from './score';
import { takenColours } from './wardrobe';

const isKnownOnStage = (round: Round) => round.step === 'fall' || isRevealed(round);

const roundView = (round: Round, now: number, isRightKnown = isRevealed(round)) => {
  const { step, question, proposals, fullTime, position, upcoming } = round;

  const view = {
    step,
    text: question.text,
    timeLeft: timeLeft(round, now),
    fullTime,
    isPaused: round.pausedAt !== null,
    rightAnswer: isRightKnown ? question.rightAnswer : null,
    funFact: isRevealed(round) ? question.funFact : null,
    position,
    total: position + upcoming.length,
    isLast: upcoming.length === 0,
  };

  if (question.type === 'text') {
    return { ...view, type: question.type } satisfies RoundView;
  }

  if (question.type === 'bluff') {
    const right = proposals.findIndex(({ isTrue }) => isTrue);

    return {
      ...view,
      type: question.type,
      choices: proposals.map(({ text }) => text),
      authors: isRightKnown ? proposals.map(({ author }) => author?.name ?? null) : [],
      rightAnswer: isRightKnown && right !== -1 ? right : null,
    } satisfies RoundView;
  }

  return (
    question.type === 'number'
      ? { ...view, type: question.type, unit: question.unit ?? null }
      : { ...view, type: question.type, choices: question.choices }
  ) satisfies RoundView;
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

  const isInCharge = isCaptain(game, secret);
  const { gesture, line } = reactionsOf(round, secret, now);

  return {
    type: 'player',
    code,
    hasTv,
    name: player.name,
    look: player.look,
    takenColours: takenColours(game, secret),
    isCaptain: isInCharge,
    secret,
    canStart: isInCharge && canStart(game),
    pickedWorld: game.pickedWorld,
    settings: isInCharge ? game.settings : null,
    lengths: isInCharge ? [...game.lengths] : [],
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
    refusedAnswers: isInCharge && round?.step === 'reveal' ? refusedAnswersOf(round) : [],
    kickable: isInCharge ? players.filter(other => other !== player).map(({ name }) => name) : [],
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
