import type { Game, Round } from '@/features/game/engine/game';
import type { BluffQuestion, Proposal } from '@/features/game/engine/question';
import { matchesText, onBoard } from '@/features/game/engine/text-answer';
import type { AnswerValue } from '@/features/game/lib/answer';

const MIN_PROPOSALS = 4;

export const ownLieOf = ({ proposals }: Round, secret: string) => {
  const index = proposals.findIndex(({ author }) => author?.secret === secret);

  return index === -1 ? null : index;
};

export const trappedBy = (round: Round, secret: string) => {
  const ownLie = ownLieOf(round, secret);

  return ownLie === null
    ? 0
    : [...round.answers.values()].filter(vote => vote?.value === ownLie).length;
};

const liesOf = ({ answers, leftLies }: Round) => [
  ...[...answers.values()].flatMap(answer => (answer === null ? [] : [String(answer.value)])),
  ...leftLies.map(({ text }) => text),
];

type Author = NonNullable<Proposal['author']>;

const lieOf = ({ step, question, answers }: Round, { secret, name }: Author) => {
  const lie = answers.get(secret) ?? null;

  return step === 'question' && question.type === 'bluff' && lie !== null
    ? [{ text: String(lie.value), author: { secret, name }, isTrue: false }]
    : [];
};

/** The round without this player and their answer. The lie that they wrote stays for the vote. */
export const withoutPlayer = (round: Round, player: Author) =>
  ({
    ...round,
    answers: new Map([...round.answers].filter(([secret]) => secret !== player.secret)),
    leftLies: [...round.leftLies, ...lieOf(round, player)],
  }) satisfies Round;

/** Whether this lie is the truth or the lie of someone else: the players must not learn which. */
export const isTaken = (
  round: Round,
  { choices, rightAnswer, otherWordings }: BluffQuestion,
  lie: AnswerValue,
) => matchesText(String(lie), [choices[rightAnswer] ?? '', ...otherWordings, ...liesOf(round)]);

/** What the players vote for: their lies, the truth, and ready-made lies when these are too few. */
export const proposalsOf = ({ players }: Game, round: Round, question: BluffQuestion) => {
  const written = [...round.leftLies, ...players.flatMap(player => lieOf(round, player))];

  const readyMade = question.choices
    .filter((_, index) => index !== question.rightAnswer)
    .filter(choice => !written.some(({ text }) => matchesText(text, [choice])))
    .slice(0, Math.max(0, MIN_PROPOSALS - 1 - written.length))
    .map(text => ({ text, author: null, isTrue: false }));

  return [
    ...written,
    ...readyMade,
    { text: question.choices[question.rightAnswer] ?? '', author: null, isTrue: true },
  ].map(({ text, author, isTrue }) => ({
    text: onBoard(text),
    author,
    isTrue,
  })) satisfies Proposal[];
};
