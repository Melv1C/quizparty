import type { Game, Question, Round } from './engine';
import { RUN_TIME } from './round-view';

const MIN_PLAYERS = 2;

const COUNTDOWN = 20_000;
const SUSPENSE = 1800;

const RIGHT_ANSWER_POINTS = 100;
const MAX_SPEED_BONUS = 50;

/** Whether `secret` is the captain, at a moment when a question can start. */
export const canStart = (game: Game, secret: string) =>
  game.players[0]?.secret === secret &&
  game.players.length >= MIN_PLAYERS &&
  (game.round === null || game.round.step === 'reveal');

/** Ask everyone a question, if `secret` may do so now. */
export function startQuestion(
  game: Game,
  { secret, question, now }: { secret: string; question: Question; now: number },
) {
  if (!canStart(game, secret)) {
    return game;
  }

  const round: Round = {
    step: 'question',
    question,
    endsAt: now + COUNTDOWN,
    answers: new Map(game.players.map(player => [player.secret, null])),
  };

  return { ...game, round };
}

/** The time until the step ends, in milliseconds. */
export const timeLeft = (round: Round, now: number) => Math.max(0, (round.endsAt ?? now) - now);

/** Set or change a player's answer. The same choice again keeps its first time. */
export function answerQuestion(
  game: Game,
  { secret, choice, now }: { secret: string; choice: number; now: number },
) {
  const { round } = game;
  const answer = round?.answers.get(secret);

  if (round?.step !== 'question' || answer === undefined || answer?.choice === choice) {
    return game;
  }

  const left = timeLeft(round, now);

  if (left === 0) {
    return game;
  }

  const speedBonus = Math.round((MAX_SPEED_BONUS * left) / COUNTDOWN);
  const answers = new Map(round.answers).set(secret, { choice, speedBonus });

  return { ...game, round: { ...round, answers } };
}

/** What a player won in this round: nothing before the reveal. */
export const gainOf = ({ step, question, answers }: Round, secret: string) => {
  const answer = answers.get(secret);

  return step === 'reveal' && answer?.choice === question.rightChoice
    ? RIGHT_ANSWER_POINTS + answer.speedBonus
    : 0;
};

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

  const revealed: Round = { ...round, step: 'reveal', endsAt: null };

  const players = game.players.map(player => ({
    ...player,
    points: player.points + gainOf(revealed, player.secret),
  }));

  return { ...game, players, round: revealed };
}
