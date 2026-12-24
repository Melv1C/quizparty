import type { Game, Round } from './engine';

const RIGHT_ANSWER_POINTS = 100;
const CLOSEST_POINTS = [100, 60, 30];
const EXACT_BONUS = 50;

/** Whether the right answer is out. */
export const isRevealed = ({ step }: Round) => step !== 'question' && step !== 'run';

// WARNING: without rounding, 0.1 and 0.3 are not at the same distance of 0.2
const distanceBetween = (a: number, b: number) => Math.round(Math.abs(a - b) * 1e6);

const closenessPoints = ({ question, answers }: Round, value: number) => {
  const { rightAnswer } = question;
  const distance = distanceBetween(value, rightAnswer);

  const closer = [...answers.values()].filter(
    other => other !== null && distanceBetween(other.value, rightAnswer) < distance,
  );

  return (CLOSEST_POINTS[closer.length] ?? 0) + (value === rightAnswer ? EXACT_BONUS : 0);
};

/** What a player won in this round: nothing before the reveal, and double for the last question. */
export const gainOf = (round: Round, secret: string) => {
  const answer = round.answers.get(secret);

  if (!isRevealed(round) || !answer) {
    return 0;
  }

  const { question, upcoming } = round;
  const rightPoints = RIGHT_ANSWER_POINTS + answer.speedBonus;
  const choicePoints = answer.value === question.rightAnswer ? rightPoints : 0;
  const points = question.type === 'number' ? closenessPoints(round, answer.value) : choicePoints;

  return points * (upcoming.length === 0 ? 2 : 1);
};

const placeOf = (points: number, all: number[]) => all.filter(other => other > points).length + 1;

/** Read a player's place, and how many places this round won them. */
export function rankingOf({ players, round }: Game) {
  const points = new Map(players.map(player => [player.secret, player.points]));

  const before = new Map(
    players.map(player => [
      player.secret,
      player.points - (round === null ? 0 : gainOf(round, player.secret)),
    ]),
  );

  const isFirstRanking = [...before.values()].every(other => other === 0);

  return (secret: string) => {
    const place = placeOf(points.get(secret) ?? 0, [...points.values()]);
    const placeBefore = placeOf(before.get(secret) ?? 0, [...before.values()]);

    return { place, move: isFirstRanking ? 0 : placeBefore - place };
  };
}
