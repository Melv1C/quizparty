import type { ServerMessage } from '@/features/game/lib/messages';
import type { RoundView } from '@/features/game/lib/round-view';
import type { StageView } from '@/features/game/lib/screen-view';

import { timeLeft } from './clock';
import { isCaptain, type Game, type Round } from './game';
import { canReact, reactionsOf } from './reactions';
import { canStart } from './round';
import { gainOf, isRevealed, rankingOf, refusedAnswersOf } from './score';
import { takenColours } from './wardrobe';

const roundView = (round: Round, now: number) => {
  const { step, question, position, upcoming } = round;

  const view = {
    step,
    text: question.text,
    timeLeft: timeLeft(round, now),
    isPaused: round.pausedAt !== null,
    rightAnswer: isRevealed(round) ? question.rightAnswer : null,
    funFact: isRevealed(round) ? question.funFact : null,
    position,
    total: position + upcoming.length,
    isLast: upcoming.length === 0,
  };

  if (question.type === 'text') {
    return { ...view, type: question.type } satisfies RoundView;
  }

  return (
    question.type === 'number'
      ? { ...view, type: question.type, unit: question.unit ?? null }
      : { ...view, type: question.type, choices: question.choices }
  ) satisfies RoundView;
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

/** What the TV and the remote players see: an answer appears once the characters move. */
export function stageView(game: Game, now: number) {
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
        answer: round === null || round.step === 'question' ? null : (answer?.value ?? null),
        faster: fasterThan(round, secret),
        gain: gainOf(round, secret),
        place,
        placeBefore,
        move,
        gesture,
        line,
      };
    }),
  } satisfies StageView;
}

export function tvView(game: Game, now: number) {
  const { code, tvSecret, round } = game;

  return {
    type: 'tv',
    code,
    secret: tvSecret,
    ...stageView(game, now),
    round: round === null ? null : roundView(round, now),
  } satisfies ServerMessage;
}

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
    isWaiting: isWaiting(round, secret),
    points: player.points,
    place: rankingOf(game)(secret).place,
    answer: round?.answers.get(secret)?.value ?? null,
    gain: gainOf(round, secret),
    canReact: canReact(round, secret, now),
    gesture,
    line,
    refusedAnswers: isInCharge && round?.step === 'reveal' ? refusedAnswersOf(round) : [],
    kickable: isInCharge ? players.filter(other => other !== player).map(({ name }) => name) : [],
    round: round === null ? null : roundView(round, now),
  } satisfies ServerMessage;
}
