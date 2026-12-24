import type { Game, Question, Round } from './engine';
import { RUN_TIME } from './round-view';
import { gainOf } from './score';

const MIN_PLAYERS = 2;

const COUNTDOWNS = { choice: 20_000, number: 30_000 };
const SUSPENSE = 1800;
const REVEAL_TIME = 9000;
const RANKING_TIME = 6000;

const MAX_SPEED_BONUS = 50;

/** Whether `secret` is the captain, at a moment when a game can start. */
export const canStart = (game: Game, secret: string) =>
  game.players[0]?.secret === secret &&
  game.players.length >= MIN_PLAYERS &&
  (game.round === null || game.round.step === 'podium');

const askNext = (game: Game, [question, ...upcoming]: Question[], now: number) => {
  if (question === undefined) {
    return game;
  }

  const round: Round = {
    step: 'question',
    question,
    upcoming,
    endsAt: now + COUNTDOWNS[question.type],
    answers: new Map(game.players.map(player => [player.secret, null])),
  };

  return { ...game, round };
};

/** Start a game with these questions and no points, if `secret` may do so now. */
export function startGame(
  game: Game,
  { secret, questions, now }: { secret: string; questions: Question[]; now: number },
) {
  if (!canStart(game, secret)) {
    return game;
  }

  const players = game.players.map(player => ({ ...player, points: 0 }));

  return askNext({ ...game, players }, questions, now);
}

/** The time until the step ends, in milliseconds. */
export const timeLeft = (round: Round, now: number) => Math.max(0, (round.endsAt ?? now) - now);

/** Set or change a player's answer. The same answer again keeps its first time. */
export function answerQuestion(
  game: Game,
  { secret, answer: value, now }: { secret: string; answer: number; now: number },
) {
  const { round } = game;
  const answer = round?.answers.get(secret);

  if (round?.step !== 'question' || answer === undefined || answer?.value === value) {
    return game;
  }

  const { question } = round;
  const isPossible = question.type === 'number' || question.choices[value] !== undefined;
  const left = timeLeft(round, now);

  if (left === 0 || !isPossible) {
    return game;
  }

  const speedBonus = Math.round((MAX_SPEED_BONUS * left) / COUNTDOWNS[question.type]);
  const answers = new Map(round.answers).set(secret, { value, speedBonus });

  return { ...game, round: { ...round, answers } };
}

/** Go to the next step of the round, if it is time. `connected` holds the secrets of the players. */
export function moveOn(game: Game, { now, connected }: { now: number; connected: Set<string> }) {
  const { round } = game;

  if (round === null || round.endsAt === null) {
    return game;
  }

  const isTimeUp = now >= round.endsAt;

  if (round.step === 'question') {
    const awaited = [...round.answers].filter(([secret]) => connected.has(secret));
    const isAnswered = awaited.length > 0 && awaited.every(([, answer]) => answer !== null);
    const running: Round = { ...round, step: 'run', endsAt: now + RUN_TIME + SUSPENSE };

    return isTimeUp || isAnswered ? { ...game, round: running } : game;
  }

  if (!isTimeUp) {
    return game;
  }

  if (round.step === 'ranking') {
    return askNext(game, round.upcoming, now);
  }

  if (round.step === 'reveal') {
    const ranked: Round =
      round.upcoming.length > 0
        ? { ...round, step: 'ranking', endsAt: now + RANKING_TIME }
        : { ...round, step: 'podium', endsAt: null };

    return { ...game, round: ranked };
  }

  const revealed: Round = { ...round, step: 'reveal', endsAt: now + REVEAL_TIME };

  const players = game.players.map(player => ({
    ...player,
    points: player.points + gainOf(revealed, player.secret),
  }));

  return { ...game, players, round: revealed };
}
