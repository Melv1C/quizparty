import type { RoundView } from './round-view';

/** The step that begins when a screen goes from `before` to `after`, if one does. */
export const enteredStep = (before: RoundView | null, after: RoundView | null) =>
  after === null || (after.step === before?.step && after.text === before.text) ? null : after.step;

/** Whether the players are answering: a bluff has two steps for it. */
export const isAnswering = ({ step }: Pick<RoundView, 'step'>) =>
  step === 'question' || step === 'vote';
