import type { AnswerValue } from '@/features/game/lib/answer';
import { toldAt } from '@/features/game/lib/fall/times';
import { MIN_PLAYERS } from '@/features/game/lib/limits';
import { RUN_TIME } from '@/features/game/lib/round-view';

import { stepEndOf, timeLeft } from './clock';
import type { Game, Round } from './game';
import { COUNTDOWNS, isPossible, type Question } from './question';
import { refusedAnswersOf, withGains } from './score';

const SUSPENSE = 1800;
const REVEAL_TIME = 8500;
const CORRECTION_TIME = 11_500;
const RANKING_TIME = 6000;

const REVEAL_REACTIONS_DELAY = 1000;
const PODIUM_REACTIONS_DELAY = 5500;

const MAX_SPEED_BONUS = 50;

const DOUBLE_TAP = 1000;

export const isBetweenGames = ({ round }: Game) => round === null || round.step === 'podium';

export const canStart = (game: Game) => game.players.length >= MIN_PLAYERS && isBetweenGames(game);

const askNext = (game: Game, [question, ...upcoming]: Question[], now: number) => {
  if (question === undefined) {
    return game;
  }

  const round: Round = {
    step: 'question',
    question,
    position: (game.round?.position ?? 0) + 1,
    upcoming,
    beganAt: now,
    endsAt: now + COUNTDOWNS[question.type],
    pausedAt: null,
    answers: new Map(game.players.map(player => [player.secret, null])),
    accepted: [],
    reactionsAt: null,
    gestures: new Map(),
    lines: new Map(),
  };

  return { ...game, round };
};

export const startGame = (game: Game, questions: Question[], now: number) =>
  askNext(
    { ...game, round: null, players: game.players.map(player => ({ ...player, points: 0 })) },
    questions,
    now,
  );

/** Set a player's answer, once per question. */
export function answerQuestion(
  game: Game,
  { secret, answer: value, now }: { secret: string; answer: AnswerValue; now: number },
) {
  const { round } = game;

  if (round?.step !== 'question' || round.answers.get(secret) !== null) {
    return game;
  }

  const { question } = round;
  const left = timeLeft(round, now);

  if (round.pausedAt !== null || left === 0 || !isPossible(question, value)) {
    return game;
  }

  const speedBonus = Math.round((MAX_SPEED_BONUS * left) / COUNTDOWNS[question.type]);
  const answers = new Map(round.answers).set(secret, { value, timeLeft: left, speedBonus });

  return { ...game, round: { ...round, answers } };
}

const onPodium = (round: Round, now: number) =>
  ({
    ...round,
    step: 'podium',
    beganAt: now,
    endsAt: null,
    reactionsAt: now + PODIUM_REACTIONS_DELAY,
    gestures: new Map(),
    lines: new Map(),
  }) satisfies Round;

const nextStep = (game: Game, round: Round, now: number) => {
  if (round.step === 'question') {
    const running: Round = {
      ...round,
      step: 'run',
      beganAt: now,
      endsAt: now + RUN_TIME + SUSPENSE,
    };

    return { ...game, round: running };
  }

  if (round.step === 'run') {
    const falling: Round = {
      ...round,
      step: 'fall',
      beganAt: now,
      endsAt: now + toldAt(round.question) * 1000,
    };

    return { ...game, round: falling };
  }

  if (round.step === 'fall') {
    const revealTime = refusedAnswersOf(round).length > 0 ? CORRECTION_TIME : REVEAL_TIME;

    return withGains(game, {
      ...round,
      step: 'reveal',
      beganAt: now,
      endsAt: now + revealTime,
      reactionsAt: now + REVEAL_REACTIONS_DELAY,
    });
  }

  if (round.step === 'ranking') {
    return askNext(game, round.upcoming, now);
  }

  const ranked: Round =
    round.upcoming.length > 0
      ? {
          ...round,
          step: 'ranking',
          beganAt: now,
          endsAt: now + RANKING_TIME,
          reactionsAt: now,
        }
      : onPodium(round, now);

  return { ...game, round: ranked };
};

/** Go to the next step of the round, if it is time. `connected` holds the secrets of the players. */
export function moveOn(game: Game, { now, connected }: { now: number; connected: Set<string> }) {
  const { round } = game;
  const end = stepEndOf(game);

  if (round === null || end === null) {
    return game;
  }

  const awaited = [...round.answers].filter(([secret]) => connected.has(secret));

  const isAnswered =
    round.step === 'question' &&
    awaited.length > 0 &&
    awaited.every(([, answer]) => answer !== null);

  return now >= end || isAnswered ? nextStep(game, round, now) : game;
}

/** Leave a question without points, or cut its fall, its reveal or its ranking short. */
export function skipStep(game: Game, now: number) {
  const { round } = game;

  if (round === null || stepEndOf(game) === null || now < round.beganAt + DOUBLE_TAP) {
    return game;
  }

  if (round.step === 'fall' || round.step === 'reveal' || round.step === 'ranking') {
    return nextStep(game, round, now);
  }

  if (round.upcoming.length > 0) {
    return askNext(game, round.upcoming, now);
  }

  const answers: Round['answers'] = new Map([...round.answers.keys()].map(key => [key, null]));

  return { ...game, round: onPodium({ ...round, answers }, now) };
}
