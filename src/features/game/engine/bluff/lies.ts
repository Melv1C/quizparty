import type { Game, Round } from '@/features/game/engine/game';
import type { Proposal } from '@/features/game/engine/question';
import { matchesText, onBoard } from '@/features/game/engine/text-answer';
import type { AnswerValue } from '@/features/game/lib/answer';
import { MAX_LIE_LENGTH, votesOn } from '@/features/game/lib/bluff/lies';
import { lieFalls } from '@/features/game/lib/fall/times';

const MIN_PROPOSALS = 4;

/** Which of the proposals is the lie of this player, if they wrote one. */
export const ownLieOf = ({ proposals }: Round, secret: string) => {
  const index = proposals.findIndex(({ author }) => author?.secret === secret);

  return index === -1 ? null : index;
};

/** Whether a player of a bluff can send this now: a lie to write, or any proposal but their own to vote for. */
export const canAnswerBluff = (round: Round, secret: string, value: AnswerValue) =>
  round.step === 'question'
    ? typeof value === 'string' && value.length <= MAX_LIE_LENGTH
    : typeof value === 'number' &&
      round.proposals[value] !== undefined &&
      value !== ownLieOf(round, secret);

const liesOf = ({ answers }: Round) =>
  [...answers.values()].flatMap(answer => (answer === null ? [] : [String(answer.value)]));

/** Whether this lie is the truth or the lie of someone else: the players must not learn which. */
export const isTaken = (round: Round, value: AnswerValue) => {
  const { step, question } = round;

  if (step !== 'question' || question.type !== 'bluff') {
    return false;
  }

  const { choices, rightAnswer, otherWordings } = question;

  return matchesText(String(value), [
    choices[rightAnswer] ?? '',
    ...otherWordings,
    ...liesOf(round),
  ]);
};

/** What the players vote for: their lies, the truth, and ready-made lies when these are too few. */
export const proposalsOf = ({ players }: Game, round: Round) => {
  const { question, answers } = round;

  if (question.type !== 'bluff') {
    return [];
  }

  const written = players.flatMap(({ secret, name }) => {
    const lie = answers.get(secret) ?? null;

    return lie === null
      ? []
      : [{ text: String(lie.value), author: { secret, name }, isTrue: false }];
  });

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

/** How long the lies take to fall, in seconds. */
export const lieFallTime = ({ proposals, answers }: Round) => {
  const votes = votesOn(
    proposals.length,
    [...answers.values()].map(vote => vote?.value ?? null),
  );

  return lieFalls(votes.filter((_, index) => !proposals[index]?.isTrue)).toldAt;
};

/** How many players voted for the lie of this one. */
export const trappedBy = (round: Round, secret: string) => {
  const ownLie = ownLieOf(round, secret);

  return ownLie === null
    ? 0
    : [...round.answers.values()].filter(vote => vote?.value === ownLie).length;
};
