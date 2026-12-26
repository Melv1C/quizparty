import { ExtrudeGeometry, Shape } from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

type Size = [width: number, height: number, depth: number];

const boxes = new Map<string, RoundedBoxGeometry>();

/** A box with soft edges, like a wooden toy. Boxes of the same size share one geometry. */
export const roundedBox = ([width, height, depth]: Size, radius = 0.3) => {
  const key = [width, height, depth, radius].join(' ');
  const box = boxes.get(key) ?? new RoundedBoxGeometry(width, height, depth, 2, radius);

  boxes.set(key, box);

  return box;
};

const extrude = ([width, height, depth]: Size, radius: number) => {
  const [x, y] = [depth / 2, height / 2];

  const side = new Shape()
    .moveTo(radius - x, -y)
    .lineTo(x - radius, -y)
    .quadraticCurveTo(x, -y, x, radius - y)
    .lineTo(x, y - radius)
    .quadraticCurveTo(x, y, x - radius, y)
    .lineTo(radius - x, y)
    .quadraticCurveTo(-x, y, -x, y - radius)
    .lineTo(-x, radius - y)
    .quadraticCurveTo(-x, -y, radius - x, -y);

  return new ExtrudeGeometry(side, { depth: width, bevelEnabled: false, curveSegments: 4 })
    .rotateY(Math.PI / 2)
    .translate(-width / 2, 0, 0);
};

const bars = new Map<string, ExtrudeGeometry>();

/** A box with soft long edges and flat ends: put end to end, bars look like a single one. */
export const barOf = (size: Size, radius = 0.3) => {
  const key = [...size, radius].join(' ');
  const bar = bars.get(key) ?? extrude(size, radius);

  bars.set(key, bar);

  return bar;
};
