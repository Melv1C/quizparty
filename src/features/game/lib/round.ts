import type { AnswerValue } from './answer';
import type { Game, Question, Round } from './engine';
import { RUN_TIME } from './round-view';
import { gainOf, refusedAnswersOf } from './score';
import { isSameText } from './text-answer';

const MIN_PLAYERS = 2;

const COUNTDOWNS = { choice: 20_000, number: 30_000, text: 30_000 };
const SUSPENSE = 1800;
const REVEAL_TIME = 9000;
const CORRECTION_TIME = 12_000;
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

/** The time until the step ends, in milliseconds. */
export const timeLeft = (round: Round, now: number) => Math.max(0, (round.endsAt ?? now) - now);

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

  if (left === 0 || !isPossible(question, value)) {
    return game;
  }

  const speedBonus = Math.round((MAX_SPEED_BONUS * left) / COUNTDOWNS[question.type]);
  const answers = new Map(round.answers).set(secret, { value, speedBonus });

  return { ...game, round: { ...round, answers } };
}

const withGains = (game: Game, round: Round) => {
  const players = game.players.map(player => {
    const before = game.round === null ? 0 : gainOf(game.round, player.secret);

    return { ...player, points: player.points - before + gainOf(round, player.secret) };
  });

  return { ...game, players, round };
};

/** Accept a refused free-text answer for everyone who gave it, if `secret` may do so now. */
export function acceptAnswer(game: Game, { secret, answer }: { secret: string; answer: string }) {
  const { round } = game;

  const canAccept =
    round?.step === 'reveal' &&
    game.players[0]?.secret === secret &&
    refusedAnswersOf(round).some(other => isSameText(other, answer));

  return canAccept ? withGains(game, { ...round, accepted: [...round.accepted, answer] }) : game;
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

  const revealTime = refusedAnswersOf(round).length > 0 ? CORRECTION_TIME : REVEAL_TIME;

  return withGains(game, { ...round, step: 'reveal', endsAt: now + revealTime });
}
