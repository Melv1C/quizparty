import { useFrame } from '@react-three/fiber';
import { use } from 'react';
import {
  Color,
  DataTexture,
  MeshBasicMaterial,
  RepeatWrapping,
  SphereGeometry,
  SRGBColorSpace,
  type BufferGeometry,
} from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

import { SuspenseContext } from '@/features/stage/lib/ambience';

const RADIUS = 0.13;
const GAP = 1.05;
const TICKS_PER_SECOND = { calm: 1.6, suspense: 9 };

const PAINTS = ['#fffbe0', '#d98a1f', '#d98a1f'];

const lights = new DataTexture(
  new Uint8Array(
    PAINTS.flatMap(paint => {
      const { r, g, b } = new Color(paint).convertLinearToSRGB();

      return [r * 255, g * 255, b * 255, 255];
    }),
  ),
  PAINTS.length,
  1,
);

lights.colorSpace = SRGBColorSpace;

lights.wrapS = RepeatWrapping;

lights.needsUpdate = true;

const MATERIAL = new MeshBasicMaterial({ map: lights });

const placesAround = (width: number, depth: number) => {
  const half = PAINTS.length * Math.round((width + depth) / GAP / PAINTS.length);
  const columns = Math.round((half * width) / (width + depth));
  const rows = half - columns;
  const [x, z] = [width / 2, depth / 2];

  return [
    ...Array.from({ length: columns }, (_, i) => [(i / columns) * width - x, -z] as const),
    ...Array.from({ length: rows }, (_, i) => [x, (i / rows) * depth - z] as const),
    ...Array.from({ length: columns }, (_, i) => [x - (i / columns) * width, z] as const),
    ...Array.from({ length: rows }, (_, i) => [-x, z - (i / rows) * depth] as const),
  ];
};

const bulbAt = ([x, z]: readonly [number, number], index: number) => {
  const bulb = new SphereGeometry(RADIUS, 8, 2, 0, 2 * Math.PI, 0, Math.PI / 2).translate(x, 0, z);
  const { uv } = bulb.attributes;

  for (let corner = 0; corner < (uv?.count ?? 0); corner += 1) {
    uv?.setXY(corner, (index + 0.5) / PAINTS.length, 0.5);
  }

  return bulb;
};

const strings = new Map<string, BufferGeometry>();

const stringOf = (width: number, depth: number) => {
  const key = `${width} ${depth}`;

  const string =
    strings.get(key) ??
    mergeGeometries(placesAround(width, depth).map((place, index) => bulbAt(place, index)));

  strings.set(key, string);

  return string;
};

/** The bulbs of a show, along the edge of a rectangle. Their light runs around it, faster during the suspense. */
export function Bulbs({ size: [width, depth] }: { size: [width: number, depth: number] }) {
  const suspenseRef = use(SuspenseContext);

  useFrame(({ clock }) => {
    const speed = TICKS_PER_SECOND[suspenseRef.current > 0.5 ? 'suspense' : 'calm'];

    lights.offset.x = -Math.floor(clock.elapsedTime * speed) / PAINTS.length;
  });

  return <mesh geometry={stringOf(width, depth)} material={MATERIAL} />;
}
