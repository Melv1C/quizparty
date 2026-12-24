import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const boxes = new Map<string, RoundedBoxGeometry>();

/** A box with soft edges, like a wooden toy. Boxes of the same size share one geometry. */
export const roundedBox = ([width, height, depth]: [number, number, number], radius = 0.3) => {
  const key = [width, height, depth, radius].join(' ');
  const box = boxes.get(key) ?? new RoundedBoxGeometry(width, height, depth, 2, radius);

  boxes.set(key, box);

  return box;
};
