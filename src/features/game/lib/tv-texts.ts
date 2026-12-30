import type { RoundView } from './round-view';

/** The part of the width of the TV that the ranking takes, on the left of the stage. */
export const RANKING_SHARE = 0.4;

const SCENE_SHOWS_SCORES = {
  choice: true,
  bluff: true,
  number: false,
  text: false,
} satisfies Record<RoundView['type'], boolean>;

/** Whether the TV writes who won what at the reveal. The scene of a choice or a bluff shows it already, except how the points of the last question double. */
export const writesScores = ({ type, isLast }: Pick<RoundView, 'type' | 'isLast'>) =>
  isLast || !SCENE_SHOWS_SCORES[type];
