import type { Look } from './look';

/** A piece of a hat, with the radius of the head as the unit and the middle of the head as the origin. */
export type HatPart = {
  paint: string;
  x?: number;
  /** The height of its base, or of its middle for a ball */
  y: number;
  z?: number;
} & (
  | { shape: 'cone'; height: number; bottom: number; top: number; tilt?: number }
  | { shape: 'ball'; radius: number }
);

/** What tells a piece from the others of its hat. */
export const keyOf = ({ shape, x = 0, y, z = 0 }: HatPart) => [shape, x, y, z].join(' ');

const cone = (
  paint: string,
  [y, height, bottom, top]: [y: number, height: number, bottom: number, top: number],
  place: { x?: number; z?: number; tilt?: number } = {},
) => ({ shape: 'cone', paint, y, height, bottom, top, ...place }) satisfies HatPart;

const ball = (paint: string, [x, y, z]: [x: number, y: number, z: number], radius: number) =>
  ({ shape: 'ball', paint, x, y, z, radius }) satisfies HatPart;

const GOLD = '#ffc21a';
const RED = '#e6332a';
const BLUE = '#2f6bff';
const PINK = '#ff6fb5';
const WHITE = '#ffffff';
const FELT = '#33324a';
const STEEL = '#aab2c5';
const LEATHER = '#8a5a34';

const crownSpikes = [0, 1, 2, 3, 4, 5].map(index => {
  const angle = (index * Math.PI) / 3;

  return cone(GOLD, [0.95, 0.45, 0.32, 0], { x: Math.sin(angle) * 0.6, z: Math.cos(angle) * 0.6 });
});

/** The hats, from the same pieces on the phones and in 3D. */
export const HATS: Record<Look['hat'], { name: string; parts: HatPart[] }> = {
  crown: {
    name: 'Couronne',
    parts: [cone(GOLD, [0.55, 0.42, 0.86, 0.92]), ...crownSpikes, ball(RED, [0, 0.76, 0.88], 0.14)],
  },
  top: {
    name: 'Haut-de-forme',
    parts: [
      cone(FELT, [0.6, 0.1, 1.15, 1.15]),
      cone(RED, [0.7, 0.25, 0.74, 0.74]),
      cone(FELT, [0.95, 0.7, 0.72, 0.8]),
    ],
  },
  party: {
    name: 'Chapeau de fête',
    parts: [
      cone(PINK, [0.65, 0.4, 0.72, 0.49]),
      cone(WHITE, [1.05, 0.35, 0.49, 0.29]),
      cone(BLUE, [1.4, 0.45, 0.29, 0.04]),
      ball(GOLD, [0, 1.9, 0], 0.18),
    ],
  },
  cap: {
    name: 'Casquette',
    parts: [
      cone(BLUE, [0.5, 0.35, 0.92, 0.78]),
      cone(BLUE, [0.85, 0.22, 0.78, 0.35]),
      ball(WHITE, [0, 1.09, 0], 0.12),
      cone(WHITE, [0.5, 0.1, 0.72, 0.72], { z: 0.75 }),
    ],
  },
  beanie: {
    name: 'Bonnet',
    parts: [
      cone(WHITE, [0.45, 0.3, 0.98, 0.98]),
      cone(RED, [0.75, 0.3, 0.9, 0.66]),
      cone(RED, [1.05, 0.18, 0.66, 0.25]),
      ball(WHITE, [0, 1.38, 0], 0.28),
    ],
  },
  chef: {
    name: 'Toque',
    parts: [
      ball(WHITE, [0, 1.4, -0.35], 0.52),
      ball(WHITE, [-0.45, 1.3, 0], 0.5),
      ball(WHITE, [0.45, 1.3, 0], 0.5),
      cone(WHITE, [0.55, 0.6, 0.82, 0.78]),
      ball(WHITE, [0, 1.35, 0.35], 0.52),
      cone(STEEL, [0.54, 0.12, 0.86, 0.86]),
    ],
  },
  viking: {
    name: 'Casque de Viking',
    parts: [
      cone(WHITE, [0.7, 0.85, 0.24, 0], { x: -0.8, tilt: 0.6 }),
      cone(WHITE, [0.7, 0.85, 0.24, 0], { x: 0.8, tilt: -0.6 }),
      cone(STEEL, [0.6, 0.32, 0.9, 0.68]),
      cone(STEEL, [0.92, 0.2, 0.68, 0.2]),
      cone(LEATHER, [0.48, 0.18, 0.96, 0.96]),
    ],
  },
  cowboy: {
    name: 'Chapeau de cow-boy',
    parts: [
      cone(LEATHER, [0.58, 0.1, 1.45, 1.45]),
      cone(RED, [0.68, 0.18, 0.8, 0.77]),
      cone(LEATHER, [0.86, 0.45, 0.77, 0.6]),
    ],
  },
};
