import type { Look } from './look';

export const COLOURS: Record<Look['colour'], { name: string; paint: string }> = {
  red: { name: 'Rouge', paint: '#e6332a' },
  orange: { name: 'Orange', paint: '#ff7a1a' },
  yellow: { name: 'Jaune', paint: '#ffc21a' },
  lime: { name: 'Vert clair', paint: '#a8d92b' },
  green: { name: 'Vert', paint: '#1fa84a' },
  cyan: { name: 'Turquoise', paint: '#19c5d1' },
  blue: { name: 'Bleu', paint: '#2f6bff' },
  navy: { name: 'Bleu nuit', paint: '#33324a' },
  purple: { name: 'Violet', paint: '#8b3fe0' },
  pink: { name: 'Rose', paint: '#ff6fb5' },
  brown: { name: 'Brun', paint: '#8a5a34' },
  white: { name: 'Blanc', paint: '#f4f1e8' },
};

const oval = ([x, y]: [x: number, y: number], [width, height]: [width: number, height: number]) =>
  `M${x - width} ${y}a${width} ${height} 0 1 0 ${2 * width} 0a${width} ${height} 0 1 0 ${-2 * width} 0Z`;

/** The light plate that every face is drawn on, so that it shows on any colour. */
export const PLATE = { paint: '#fff6e5', path: oval([50, 50], [48, 44]) };

/** Those that players pick, and the one of the tears. */
export type Face = Look['face'] | 'sad';

/** The faces, as SVG paths in a square of 100: what is filled with ink, and what is a line. */
export const FACES: Record<Face, { name: string; fill: string; line: string }> = {
  happy: {
    name: 'Content',
    fill: oval([32, 42], [8, 12]) + oval([68, 42], [8, 12]),
    line: 'M30 64q20 18 40 0',
  },
  laughing: {
    name: 'Mort de rire',
    fill: 'M28 57h44q-3 27 -22 27t-22 -27Z',
    line: 'M20 44l12 -12l12 12M56 44l12 -12l12 12',
  },
  winking: {
    name: 'Clin d’œil',
    fill: oval([32, 42], [8, 12]),
    line: 'M58 44q10 -9 20 0M32 66q22 16 38 -4',
  },
  surprised: {
    name: 'Surpris',
    fill: oval([30, 40], [9, 13]) + oval([70, 40], [9, 13]) + oval([50, 74], [10, 13]),
    line: '',
  },
  cool: {
    name: 'Cool',
    fill: 'M12 32h35v10q0 14 -16 14t-19 -14ZM53 32h35v10q-3 14 -19 14t-16 -14Z',
    line: 'M14 34h72M40 73q14 6 24 -5',
  },
  grumpy: {
    name: 'Grognon',
    fill: oval([33, 48], [7, 9]) + oval([67, 48], [7, 9]),
    line: 'M18 28l25 10M82 28l-25 10M32 76q18 -16 36 0',
  },
  sad: {
    name: 'Triste',
    fill: 'M30 84q0 -24 20 -24t20 24Z',
    line: 'M16 34l24 -10M84 34l-24 -10M20 46q10 10 22 0M58 46q12 10 22 0',
  },
};

/** A look as the screens draw it: a gesture has a face that players cannot pick. */
export type ShownLook = Omit<Look, 'face'> & { face: Face };
