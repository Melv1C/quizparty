import type { AnswerValue } from '@/features/game/lib/answer';
import { LAST_QUESTION_FACTOR } from '@/features/game/lib/round-view';

import { isRevealed, type Game, type Round } from './game';
import type { NumberQuestion } from './question';
import { isSameText, matchesText } from './text-answer';

const RIGHT_ANSWER_POINTS = 100;
const MAX_CLOSENESS_POINTS = 100;
const CLOSEST_BONUS = 50;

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

const isRight = ({ question, accepted }: Round, value: AnswerValue) => {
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

/** What the answer of a player is worth, double for the last question. It is a secret before the characters fall. */
export const worthOf = (round: Round, secret: string) => {
  const answer = round.answers.get(secret);

  if (!answer) {
    return 0;
  }

  const { question, upcoming } = round;
  const rightPoints = isRight(round, answer.value) ? RIGHT_ANSWER_POINTS + answer.speedBonus : 0;

  const points =
    question.type === 'number' ? closenessPoints(round, answer.value, question) : rightPoints;

  return points * (upcoming.length === 0 ? LAST_QUESTION_FACTOR : 1);
};

/** What a player won in this round: nothing before the reveal. */
export const gainOf = (round: Round | null, secret: string) =>
  round !== null && isRevealed(round) ? worthOf(round, secret) : 0;

/** The game with this round, and the points it gives instead of those it gave before. */
export const withGains = (game: Game, round: Round) => {
  const players = game.players.map(player => {
    const won = gainOf(round, player.secret) - gainOf(game.round, player.secret);

    return { ...player, points: player.points + won };
  });

  return { ...game, players, round };
};

const placeOf = (points: number, all: number[]) => all.filter(other => other > points).length + 1;

/** Read a player's place, and how many places this round won them. */
export function rankingOf({ players, round }: Game) {
  const points = new Map(players.map(player => [player.secret, player.points]));

  const before = new Map(
    players.map(player => [player.secret, player.points - gainOf(round, player.secret)]),
  );

  const isFirstRanking = [...before.values()].every(other => other === 0);

  return (secret: string) => {
    const place = placeOf(points.get(secret) ?? 0, [...points.values()]);
    const placeBefore = placeOf(before.get(secret) ?? 0, [...before.values()]);

    return { place, placeBefore, move: isFirstRanking ? 0 : placeBefore - place };
  };
}
