const PODIUM_GAP = 1.6;

/** When the players of this place drop on the podium, in seconds: the third ones first, the winner last. */
export const podiumDropAt = (place: 1 | 2 | 3) => (3 - place) * PODIUM_GAP;

/** When everyone has seen the winner land, in milliseconds: no screen writes the final ranking before. */
export const WINNER_TOLD_AT = (podiumDropAt(1) + 1) * 1000;
