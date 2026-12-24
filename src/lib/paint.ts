/** The colour of the outlines and the words, on every screen. */
export const INK = '#1c1a2e';

/** The paints of the toy box, on the TV and on the phones. `src/styles.css` holds the same ones as tokens. */
export const PAINT = {
  wall: '#3557f0',
  sun: '#ffd23f',
  cream: '#fff3d6',
  coral: '#ff5d4d',
  sky: '#35b8ff',
  grape: '#9b51e8',
  leaf: '#1fd673',
  candy: '#ff7ac0',
  ink: INK,
} as const;

/** The paints of the four choices, on every screen. None is green, the colour of a right answer. */
export const CHOICE_PAINTS = [PAINT.coral, PAINT.sky, PAINT.sun, '#b98aff'];
