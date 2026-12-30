import * as z from 'zod';

/** The steps of a round, in their order: a question skips some of them, such as the `vote` of a bluff. */
export const stepSchema = z.enum([
  'question',
  'vote',
  'run',
  'fall',
  'reveal',
  'ranking',
  'podium',
]);

export type Step = z.infer<typeof stepSchema>;

const PHASES = {
  question: 'answering',
  vote: 'answering',
  run: 'suspense',
  fall: 'suspense',
  reveal: 'revealed',
  ranking: 'revealed',
  podium: 'revealed',
} satisfies Record<Step, 'answering' | 'suspense' | 'revealed'>;

/** Whether the players are answering: a bluff has two steps for it. */
export const isAnswering = ({ step }: { step: Step }) => PHASES[step] === 'answering';

/** Whether nobody can answer any more, and nobody knows the result yet. */
export const isSuspense = ({ step }: { step: Step }) => PHASES[step] === 'suspense';

/** Whether everyone knows the right answer, and has their points. */
export const isRevealed = ({ step }: { step: Step }) => PHASES[step] === 'revealed';
