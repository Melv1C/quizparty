import {
  BufferAttribute,
  CapsuleGeometry,
  Color,
  CylinderGeometry,
  ExtrudeGeometry,
  MathUtils,
  Shape,
  Sphere,
  SphereGeometry,
  Vector3,
  type BufferGeometry,
} from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

import { HATS, type HatPart } from '@/features/character/lib/hats';
import type { Look } from '@/features/character/lib/look';

type Size = [width: number, height: number, depth: number];

const boxes = new Map<string, RoundedBoxGeometry>();

const FOOT_SHADE = 0.45;

const shadedDown = <Box extends BufferGeometry>(box: Box, height: number) => {
  const position = box.getAttribute('position');
  const colours = new BufferAttribute(new Float32Array(position.count * 3), 3);

  for (let index = 0; index < position.count; index += 1) {
    const shade = MathUtils.lerp(FOOT_SHADE, 1, position.getY(index) / height + 0.5);

    colours.setXYZ(index, shade, shade, shade);
  }

  box.setAttribute('color', colours);

  return box;
};

/** A box with soft edges, like a wooden toy. Boxes of the same size share one geometry. With `vertexColors`, it gets darker towards its foot. */
export const roundedBox = ([width, height, depth]: Size, radius = 0.3) => {
  const key = [width, height, depth, radius].join(' ');

  const box =
    boxes.get(key) ?? shadedDown(new RoundedBoxGeometry(width, height, depth, 2, radius), height);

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
  const bar = bars.get(key) ?? shadedDown(extrude(size, radius), size[1]);

  bars.set(key, bar);

  return bar;
};

/** Where the head is on a body, for what has a radius of 1 around the origin. */
export const HEAD = { y: 1.75, tilt: -0.25, scale: 0.55 };

const painted = (geometry: BufferGeometry, paint: string) => {
  const { count } = geometry.getAttribute('position');
  const colours = new BufferAttribute(new Float32Array(count * 3), 3);
  const { r, g, b } = new Color(paint);

  for (let index = 0; index < count; index += 1) {
    colours.setXYZ(index, r, g, b);
  }

  return geometry.setAttribute('color', colours);
};

const onHead = (geometry: BufferGeometry) =>
  geometry.scale(HEAD.scale, HEAD.scale, HEAD.scale).rotateX(HEAD.tilt).translate(0, HEAD.y, 0);

const hatPiece = (part: HatPart) => {
  const { x = 0, y, z = 0 } = part;

  const piece =
    part.shape === 'ball'
      ? new SphereGeometry(part.radius, 14, 10)
      : new CylinderGeometry(part.top, part.bottom, part.height, 20)
          .translate(0, part.height / 2, 0)
          .rotateZ(part.tilt ?? 0);

  return piece.translate(x, y, z);
};

const bodies = new Map<string, BufferGeometry>();

/** The body, the head and the hat of a character in one piece, with its colours: the GPU draws it at once. */
export const bodyOf = (paint: string, hat: Look['hat']) => {
  const key = `${paint} ${hat}`;

  const known = bodies.get(key);

  if (known !== undefined) {
    return known;
  }

  const trunk = new CapsuleGeometry(0.45, 0.6, 5, 14).translate(0, 0.75, 0);
  const head = onHead(new SphereGeometry(1, 20, 14));

  const body = mergeGeometries([
    painted(trunk, paint),
    painted(head, paint),
    ...HATS[hat].parts.map(part => painted(onHead(hatPiece(part)), part.paint)),
  ]);

  // WARNING: three draws the transparent pieces from the furthest middle to the nearest: with its own, a body that leans back comes after its face, with a hole around it. It also hides what is out of this sphere's view, so the whole body must fit in
  body.boundingSphere = new Sphere(new Vector3(0, HEAD.y, 0), HEAD.y);

  bodies.set(key, body);

  return body;
};
