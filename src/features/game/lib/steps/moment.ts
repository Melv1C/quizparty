import type { Step } from './steps';

interface Moment {
  step: Step;
  text: string;
}

/** What tells a step of a round from every other one of the game. */
export const momentKeyOf = (round: Moment | null) =>
  round === null ? 'lobby' : `${round.step} ${round.text}`;

/** The step that begins when a screen goes from `before` to `after`, if one does. */
export const enteredStep = (before: Moment | null, after: Moment | null) =>
  after === null || momentKeyOf(before) === momentKeyOf(after) ? null : after.step;
