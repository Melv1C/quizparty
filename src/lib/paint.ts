/** The colour of the outlines and the words, on every screen. */
export const INK = '#1c1a2e';

/** The paints of the toy box, on the TV and on the phones. */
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

/** The paint of each place on the podium. */
export const MEDALS = { 1: '#ffc21a', 2: '#c9ced9', 3: '#e0915a' } as const;

const CHOICE_PAINTS = [PAINT.coral, PAINT.sky, PAINT.sun, '#b98aff'];

/** The paint of a choice, on every screen. None is green, the colour of a right answer. */
export const choicePaint = (choice: number) =>
  CHOICE_PAINTS[choice % CHOICE_PAINTS.length] ?? PAINT.sun;
