import { randomInt } from 'node:crypto';

import type { Question } from '@/features/game/engine/question';

const shuffle = (questions: Question[]) =>
  questions
    .map(question => ({ question, order: randomInt(2 ** 32) }))
    .toSorted((a, b) => a.order - b.order)
    .map(({ question }) => question);

const mixThemes = (questions: Question[]) => {
  const shuffled = shuffle(questions);

  const turnOf = ({ theme }: Question, index: number) =>
    shuffled.slice(0, index).filter(other => other.theme === theme).length;

  return shuffled
    .map((question, index) => ({ question, turn: turnOf(question, index) }))
    .toSorted((a, b) => a.turn - b.turn)
    .map(({ question }) => question);
};

/**
 * Take `count` questions from the deck, or all of them when there are fewer. A deck that runs out
 * takes back the questions already used.
 */
export function drawQuestions(deck: Question[], all: Question[], count: number) {
  const used = deck.length < count ? all.filter(question => !deck.includes(question)) : [];
  const pile = [...deck, ...mixThemes(used)];

  return { drawn: pile.slice(0, count), deck: pile.slice(count) };
}
