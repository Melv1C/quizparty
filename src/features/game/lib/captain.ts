import { isCaptain, type Game, type Round } from './engine';
import { askNext, moveOn, timeLeft } from './round';
import { refusedAnswersOf, withGains } from './score';
import { isSameText } from './text-answer';

const DOUBLE_TAP = 1000;

/** Stop the step where it is, if `secret` may do so now. */
export function pauseGame(game: Game, { secret, now }: { secret: string; now: number }) {
  const { round } = game;

  if (!isCaptain(game, secret) || round === null || round.endsAt === null) {
    return game;
  }

  return round.pausedAt === null ? { ...game, round: { ...round, pausedAt: now } } : game;
}

/** Go on with the time that was left at the pause, if `secret` may do so now. */
export function resumeGame(game: Game, { secret, now }: { secret: string; now: number }) {
  const { round } = game;

  if (!isCaptain(game, secret) || round === null || round.pausedAt === null) {
    return game;
  }

  return { ...game, round: { ...round, endsAt: now + timeLeft(round, now), pausedAt: null } };
}

/** Leave a question without points, or cut its reveal or its ranking short, if `secret` may do so now. */
export function skipStep(game: Game, { secret, now }: { secret: string; now: number }) {
  const { round } = game;

  if (
    !isCaptain(game, secret) ||
    round === null ||
    round.endsAt === null ||
    round.pausedAt !== null ||
    now < round.beganAt + DOUBLE_TAP
  ) {
    return game;
  }

  if (round.step === 'reveal' || round.step === 'ranking') {
    return moveOn({ ...game, round: { ...round, endsAt: now } }, { now, connected: new Set() });
  }

  if (round.upcoming.length > 0) {
    return askNext(game, round.upcoming, now);
  }

  const answers: Round['answers'] = new Map([...round.answers.keys()].map(key => [key, null]));

  return {
    ...game,
    round: { ...round, step: 'podium' as const, beganAt: now, endsAt: null, answers },
  };
}

/** Remove a player for good, and give the points of the question again, if `secret` may do so. */
export function kickPlayer(game: Game, { secret, name }: { secret: string; name: string }) {
  const kicked = game.players.find(player => player.name === name);

  if (!isCaptain(game, secret) || kicked === undefined || kicked.secret === secret) {
    return game;
  }

  const players = game.players.filter(player => player !== kicked);
  const left: Game = { ...game, players, kicked: [...game.kicked, kicked.secret] };
  const { round } = game;

  if (round === null) {
    return left;
  }

  const answers = new Map([...round.answers].filter(([other]) => other !== kicked.secret));

  return withGains(left, { ...round, answers });
}

/** Accept a refused free-text answer for everyone who gave it, if `secret` may do so now. */
export function acceptAnswer(game: Game, { secret, answer }: { secret: string; answer: string }) {
  const { round } = game;

  const canAccept =
    round?.step === 'reveal' &&
    isCaptain(game, secret) &&
    refusedAnswersOf(round).some(other => isSameText(other, answer));

  return canAccept ? withGains(game, { ...round, accepted: [...round.accepted, answer] }) : game;
}
