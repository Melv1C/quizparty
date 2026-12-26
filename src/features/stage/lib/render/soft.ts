import {
  BufferAttribute,
  CircleGeometry,
  CylinderGeometry,
  Path,
  Shape,
  ShapeGeometry,
  RingGeometry,
  type BufferGeometry,
} from 'three';

const faded = (geometry: BufferGeometry, alphaAt: (x: number, y: number, z: number) => number) => {
  const position = geometry.getAttribute('position');
  const colours = new BufferAttribute(new Float32Array(position.count * 4), 4);

  for (let index = 0; index < position.count; index += 1) {
    colours.setXYZW(
      index,
      1,
      1,
      1,
      alphaAt(position.getX(index), position.getY(index), position.getZ(index)),
    );
  }

  return geometry.setAttribute('color', colours);
};

/** A round spot that fades to its edge, flat on the ground. */
export const SPOT = faded(new CircleGeometry(1, 24), (x, y) => 1 - Math.hypot(x, y)).rotateX(
  -Math.PI / 2,
);

/** A beam of light from the height `height`, which fades on its way down, and to its sides for who looks along z. */
export const beamOf = (top: number, bottom: number, height: number) =>
  faded(
    new CylinderGeometry(top, bottom, height, 40, 8, true),
    (x, y, z) => (0.5 + y / height) * (z / Math.hypot(x, z)) ** 2,
  );

const outline = <Line extends Path>(line: Line, [width, depth, radius]: [number, number, number]) =>
  line
    .moveTo(radius - width, -depth)
    .lineTo(width - radius, -depth)
    .quadraticCurveTo(width, -depth, width, radius - depth)
    .lineTo(width, depth - radius)
    .quadraticCurveTo(width, depth, width - radius, depth)
    .lineTo(radius - width, depth)
    .quadraticCurveTo(-width, depth, -width, depth - radius)
    .lineTo(-width, radius - depth)
    .quadraticCurveTo(-width, -depth, radius - width, -depth);

const collars = new Map<string, ShapeGeometry>();

/** The foam around something that stands in the water: a flat ring with round corners. */
export const collarOf = (width: number, depth: number, thickness: number) => {
  const key = [width, depth, thickness].join(' ');
  const known = collars.get(key);

  if (known !== undefined) {
    return known;
  }

  const shape = outline(new Shape(), [width / 2 + thickness, depth / 2 + thickness, thickness * 2]);

  shape.holes.push(outline(new Path(), [width / 2 - 0.1, depth / 2 - 0.1, 0.3]));

  const collar = new ShapeGeometry(shape, 6);

  collar.rotateX(-Math.PI / 2);

  collars.set(key, collar);

  return collar;
};

/** The foam around a round thing. */
export const rippleOf = (radius: number, thickness: number) =>
  new RingGeometry(radius, radius + thickness, 32).rotateX(-Math.PI / 2);
