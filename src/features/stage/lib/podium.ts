const DROP_DELAY = 1.6;

/** The blocks of the podium. Their players drop from the sky one block after the other, the winner last. */
export const PODIUM = [
  { place: 1, x: 0, top: 3.6, delay: 2 * DROP_DELAY },
  { place: 2, x: -6, top: 2.2, delay: DROP_DELAY },
  { place: 3, x: 6, top: 1, delay: 0 },
];

/** When the winner drops, in seconds. */
export const WINNER_DELAY = Math.max(...PODIUM.map(({ delay }) => delay));

/** When everyone has seen the winner land, in milliseconds: no screen writes the final ranking before. */
export const WINNER_TOLD_AT = (WINNER_DELAY + 1) * 1000;
