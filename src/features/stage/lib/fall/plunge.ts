export const GRAVITY = 30;

/** How far something has fallen after `seconds`, once it has hung in the air for a moment. */
export const fallOf = (seconds: number, hang = 0) =>
  (GRAVITY * Math.max(0, seconds - hang) ** 2) / 2;

/** How long those who fall stay under, in seconds. */
export const RISE_DELAY = 1.7;
