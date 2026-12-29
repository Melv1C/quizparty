import type { AnswerValue } from '@/features/game/lib/answer';
import { LAST_QUESTION_FACTOR } from '@/features/game/lib/round-view';

import { trappedBy } from './bluff/lies';
import { isRevealed, type Game, type Round } from './game';
import type { NumberQuestion } from './question';
import { isSameText, matchesText } from './text-answer';

const RIGHT_ANSWER_POINTS = 100;
const MAX_CLOSENESS_POINTS = 100;
const CLOSEST_BONUS = 50;
const TRAP_POINTS = 25;

export const answersWithout = ({ answers }: Round, secret: string) =>
  new Map([...answers].filter(([other]) => other !== secret));

// WARNING: without rounding, 0.1 and 0.3 are not at the same distance of 0.2
const distanceBetween = (a: number, b: number) => Math.round(Math.abs(a - b) * 1e6) / 1e6;

const closenessPoints = (
  { answers }: Round,
  value: AnswerValue,
  { rightAnswer, margin }: NumberQuestion,
) => {
  const distance = distanceBetween(Number(value), rightAnswer);

  const isClosest = [...answers.values()].every(
    other => other === null || distanceBetween(Number(other.value), rightAnswer) >= distance,
  );

  const closeness = Math.max(0, 1 - distance / margin);

  return Math.round(MAX_CLOSENESS_POINTS * closeness) + (isClosest ? CLOSEST_BONUS : 0);
};

const isRight = ({ question, proposals, accepted }: Round, value: AnswerValue) => {
  if (question.type === 'bluff') {
    return proposals[Number(value)]?.isTrue;
  }

  if (question.type !== 'text') {
    return value === question.rightAnswer;
  }

  const text = String(value);

  return (
    matchesText(text, [question.rightAnswer, ...question.variants]) ||
    accepted.some(other => isSameText(other, text))
  );
};

/** The free-text answers that are not right, without the identical ones. */
export const refusedAnswersOf = (round: Round) => {
  if (round.question.type !== 'text') {
    return [];
  }

  const refused = [...round.answers.values()].flatMap(answer =>
    answer === null || isRight(round, answer.value) ? [] : [String(answer.value)],
  );

  return refused.filter(
    (text, index) => refused.findIndex(other => isSameText(other, text)) === index,
  );
};

const answerPoints = (
  round: Round,
  { value, speedBonus }: { value: AnswerValue; speedBonus: number },
) => {
  const { question } = round;

  if (question.type === 'number') {
    return closenessPoints(round, value, question);
  }

  if (!isRight(round, value)) {
    return 0;
  }

  return RIGHT_ANSWER_POINTS + (question.type === 'bluff' ? 0 : speedBonus);
};

const trapPoints = (round: Round, secret: string) => TRAP_POINTS * trappedBy(round, secret);

/** What the answer of a player is worth, with what their lie brings, double for the last question. It is a secret before the characters fall. */
export const worthOf = (round: Round, secret: string) => {
  const answer = round.answers.get(secret) ?? null;
  const points = (answer === null ? 0 : answerPoints(round, answer)) + trapPoints(round, secret);

  return points * (round.upcoming.length === 0 ? LAST_QUESTION_FACTOR : 1);
};

/** What a player won in this round: nothing before the reveal. */
export const gainOf = (round: Round | null, secret: string) =>
  round !== null && isRevealed(round) ? worthOf(round, secret) : 0;

/** Whether a player found the answer, which a trap does not need: false before the reveal. */
export const wasRight = (round: Round | null, secret: string) => {
  const answer = round?.answers.get(secret) ?? null;

  return round !== null && isRevealed(round) && answer !== null && answerPoints(round, answer) > 0;
};

/** The game with this round, and the points it gives instead of those it gave before. */
export const withGains = (game: Game, round: Round) => {
  const players = game.players.map(player => {
    const won = gainOf(round, player.secret) - gainOf(game.round, player.secret);

    return { ...player, points: player.points + won };
  });

  return { ...game, players, round };
};
