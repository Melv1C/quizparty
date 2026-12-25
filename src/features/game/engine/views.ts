import type { ServerMessage } from '@/features/game/lib/messages';
import type { RoundView } from '@/features/game/lib/round-view';

import { timeLeft } from './clock';
import { isCaptain, type Game, type Round } from './game';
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

export function tvView(game: Game, now: number) {
  const { code, tvSecret, players, world, round } = game;
  const ranking = rankingOf(game);

  return {
    type: 'tv',
    code,
    secret: tvSecret,
    world,
    players: players.map(({ secret, name, look, points, leftAt }) => {
      const { place, placeBefore, move } = ranking(secret);
      const answer = round?.answers.get(secret) ?? null;

      return {
        name,
        look,
        points,
        isConnected: leftAt === null,
        isWaiting: isWaiting(round, secret),
        hasAnswered: answer !== null,
        answer: round === null || round.step === 'question' ? null : (answer?.value ?? null),
        gain: gainOf(round, secret),
        place,
        placeBefore,
        move,
      };
    }),
    round: round === null ? null : roundView(round, now),
  } satisfies ServerMessage;
}

export function playerView(game: Game, secret: string, now: number) {
  const { players, kicked, round } = game;

  if (kicked.includes(secret)) {
    return { type: 'kicked' } satisfies ServerMessage;
  }

  const player = players.find(other => other.secret === secret);

  if (player === undefined) {
    return { type: 'left' } satisfies ServerMessage;
  }

  const isInCharge = isCaptain(game, secret);

  return {
    type: 'player',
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
    refusedAnswers: isInCharge && round?.step === 'reveal' ? refusedAnswersOf(round) : [],
    kickable: isInCharge ? players.filter(other => other !== player).map(({ name }) => name) : [],
    round: round === null ? null : roundView(round, now),
  } satisfies ServerMessage;
}
