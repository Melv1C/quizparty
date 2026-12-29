import type { AnswerValue } from '@/features/game/lib/answer';
import { isAnswering } from '@/features/game/lib/entered-step';
import { toldAt } from '@/features/game/lib/fall/times';
import { MIN_PLAYERS } from '@/features/game/lib/limits';
import { RUN_TIME } from '@/features/game/lib/round-view';

import { canAnswerBluff, isTaken, proposalsOf } from './bluff/lies';
import { lieFallTime } from './bluff/votes';
import { stepEndOf, timeLeft } from './clock';
import type { Game, Round } from './game';
import { isPossible, type Question } from './question';
import { refusedAnswersOf, withGains } from './score';
import { timeToAnswer } from './settings';

const SUSPENSE = 1800;
const REVEAL_TIME = 8500;
const CORRECTION_TIME = 11_500;

const REVEAL_REACTIONS_DELAY = 1000;
const PODIUM_REACTIONS_DELAY = 5500;

const MAX_SPEED_BONUS = 50;

const DOUBLE_TAP = 1000;

type Shuffle = <Item>(items: Item[]) => Item[];

export const isBetweenGames = ({ round }: Game) => round === null || round.step === 'podium';

export const canStart = (game: Game) => game.players.length >= MIN_PLAYERS && isBetweenGames(game);

const askNext = (game: Game, [question, ...upcoming]: Question[], now: number) => {
  if (question === undefined) {
    return game;
  }

  const fullTime = timeToAnswer(game, question.type);

  const round: Round = {
    step: 'question',
    question,
    fullTime,
    position: (game.round?.position ?? 0) + 1,
    upcoming,
    askedAt: now,
    beganAt: now,
    endsAt: now + fullTime,
    pausedAt: null,
    answers: new Map(game.players.map(player => [player.secret, null])),
    takenLies: new Map(),
    leftLies: [],
    proposals: [],
    accepted: [],
    reported: [],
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

/** Set a player's answer, once per question, and once per step of a bluff. */
export function answerQuestion(
  game: Game,
  { secret, answer: value, now }: { secret: string; answer: AnswerValue; now: number },
) {
  const { round } = game;

  if (round === null || !isAnswering(round) || round.answers.get(secret) !== null) {
    return game;
  }

  const { question, fullTime } = round;
  const left = timeLeft(round, now);

  const canAnswer =
    question.type === 'bluff' ? canAnswerBluff(round, secret, value) : isPossible(question, value);

  if (round.pausedAt !== null || left === 0 || !canAnswer) {
    return game;
  }

  if (isTaken(round, value)) {
    const takenLies = new Map(round.takenLies).set(secret, String(value));

    return { ...game, round: { ...round, takenLies } };
  }

  const speedBonus = Math.round((MAX_SPEED_BONUS * left) / fullTime);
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

const unanswered = ({ answers }: Round) =>
  new Map([...answers.keys()].map(secret => [secret, null]));

const openVote = (
  game: Game,
  round: Round,
  { now, shuffle }: { now: number; shuffle: Shuffle },
) => {
  const fullTime = timeToAnswer(game, 'vote');

  const voting: Round = {
    ...round,
    step: 'vote',
    fullTime,
    beganAt: now,
    endsAt: now + fullTime,
    proposals: shuffle(proposalsOf(game, round)),
    answers: unanswered(round),
  };

  return { ...game, round: voting };
};

const fallTimeOf = (round: Round) =>
  Math.round(
    1000 * (round.question.type === 'bluff' ? lieFallTime(round) : toldAt(round.question)),
  );

const nextStep = (game: Game, round: Round, now: number) => {
  if (isAnswering(round)) {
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
      endsAt: now + fallTimeOf(round),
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

  const ranked: Round =
    round.upcoming.length > 0
      ? {
          ...round,
          step: 'ranking',
          beganAt: now,
          endsAt: null,
          reactionsAt: now,
        }
      : onPodium(round, now);

  return { ...game, round: ranked };
};

/** Go to the next step of the round, if it is time. `shuffle` puts what the players vote for in a random order. */
export function moveOn(game: Game, now: number, shuffle: Shuffle) {
  const { round } = game;
  const end = stepEndOf(game);

  if (round === null || end === null || now < end) {
    return game;
  }

  return round.step === 'question' && round.question.type === 'bluff'
    ? openVote(game, round, { now, shuffle })
    : nextStep(game, round, now);
}

/** Leave a question without points, cut its fall or its reveal short, or go on from the ranking. */
export function skipStep(game: Game, now: number) {
  const { round } = game;

  if (
    round === null ||
    round.step === 'podium' ||
    round.pausedAt !== null ||
    now < round.beganAt + DOUBLE_TAP
  ) {
    return game;
  }

  if (round.step === 'fall' || round.step === 'reveal') {
    return nextStep(game, round, now);
  }

  if (round.upcoming.length > 0) {
    return askNext(game, round.upcoming, now);
  }

  return { ...game, round: onPodium({ ...round, answers: unanswered(round) }, now) };
}
