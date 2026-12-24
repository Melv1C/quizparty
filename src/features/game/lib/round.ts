import type { AnswerValue } from './answer';
import { isCaptain, type Game, type Question, type Round } from './engine';
import { RUN_TIME } from './round-view';
import { refusedAnswersOf, withGains } from './score';

const MIN_PLAYERS = 2;

const COUNTDOWNS = { choice: 20_000, number: 30_000, text: 30_000 };
const SUSPENSE = 1800;
const REVEAL_TIME = 9000;
const CORRECTION_TIME = 12_000;
const RANKING_TIME = 6000;

const MAX_SPEED_BONUS = 50;

/** Whether `secret` is the captain, at a moment when a game can start. */
export const canStart = (game: Game, secret: string) =>
  isCaptain(game, secret) &&
  game.players.length >= MIN_PLAYERS &&
  (game.round === null || game.round.step === 'podium');

/** Ask the first of these questions, if there is one. */
export const askNext = (game: Game, [question, ...upcoming]: Question[], now: number) => {
  if (question === undefined) {
    return game;
  }

  const round: Round = {
    step: 'question',
    question,
    upcoming,
    beganAt: now,
    endsAt: now + COUNTDOWNS[question.type],
    pausedAt: null,
    answers: new Map(game.players.map(player => [player.secret, null])),
    accepted: [],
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

/** The time until the step ends, in milliseconds. It stands still during a pause. */
export const timeLeft = ({ endsAt, pausedAt }: Round, now: number) =>
  endsAt === null ? 0 : Math.max(0, endsAt - (pausedAt ?? now));

const isPossible = (question: Question, value: AnswerValue) => {
  if (question.type === 'choice') {
    return typeof value === 'number' && question.choices[value] !== undefined;
  }

  return typeof value === (question.type === 'number' ? 'number' : 'string');
};

/** Set or change a player's answer. The same answer again keeps its first time. */
export function answerQuestion(
  game: Game,
  { secret, answer: value, now }: { secret: string; answer: AnswerValue; now: number },
) {
  const { round } = game;
  const answer = round?.answers.get(secret);

  if (round?.step !== 'question' || answer === undefined || answer?.value === value) {
    return game;
  }

  const { question } = round;
  const left = timeLeft(round, now);

  if (round.pausedAt !== null || left === 0 || !isPossible(question, value)) {
    return game;
  }

  const speedBonus = Math.round((MAX_SPEED_BONUS * left) / COUNTDOWNS[question.type]);
  const answers = new Map(round.answers).set(secret, { value, speedBonus });

  return { ...game, round: { ...round, answers } };
}

/** Go to the next step of the round, if it is time. `connected` holds the secrets of the players. */
export function moveOn(game: Game, { now, connected }: { now: number; connected: Set<string> }) {
  const { round } = game;

  if (round === null || round.endsAt === null || round.pausedAt !== null) {
    return game;
  }

  const isTimeUp = now >= round.endsAt;

  if (round.step === 'question') {
    const awaited = [...round.answers].filter(([secret]) => connected.has(secret));
    const isAnswered = awaited.length > 0 && awaited.every(([, answer]) => answer !== null);

    const running: Round = {
      ...round,
      step: 'run',
      beganAt: now,
      endsAt: now + RUN_TIME + SUSPENSE,
    };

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
        ? { ...round, step: 'ranking', beganAt: now, endsAt: now + RANKING_TIME }
        : { ...round, step: 'podium', beganAt: now, endsAt: null };

    return { ...game, round: ranked };
  }

  const revealTime = refusedAnswersOf(round).length > 0 ? CORRECTION_TIME : REVEAL_TIME;

  return withGains(game, { ...round, step: 'reveal', beganAt: now, endsAt: now + revealTime });
}
