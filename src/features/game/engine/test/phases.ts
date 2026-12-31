import type { Question } from '@/features/game/engine/question';
import { answer, start, waitForSteps } from '@/features/game/engine/test/game';
import { lobbyWith } from '@/features/game/engine/test/lobby';

export const QUESTIONS: Question[] = ['Question 1', 'Question 2'].map(text => ({
  type: 'number',
  text,
  rightAnswer: 10,
  margin: 10,
  theme: 'Géographie',
  explanation: 'Dix.',
}));

export const lobby = () => lobbyWith(['Léa', 'Tom', 'Zoé']);

/** The same game at each step of its first question, which everyone answered, then at the `next` one: the podium when `count` is 1. */
export const phasesOf = (count = 2) => {
  const asked = start(lobby(), QUESTIONS.slice(0, count));
  const question = answer(answer(answer(asked, ['Léa', 13]), ['Tom', 11]), ['Zoé', 12]);
  const run = waitForSteps(question);
  const fall = waitForSteps(run);
  const reveal = waitForSteps(fall);

  return { question, run, fall, reveal, next: waitForSteps(reveal) };
};
