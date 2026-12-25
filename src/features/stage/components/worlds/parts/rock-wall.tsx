import { useMemo } from 'react';
import { BufferAttribute, Color, DoubleSide, PlaneGeometry } from 'three';

import { scatter } from '@/features/stage/lib/scatter';

interface RockColours {
  dark: string;
  light: string;
  /** At the foot of the wall */
  low: string;
}

interface Wall {
  size: [width: number, height: number];
  /** How far its facets stick out */
  bump: number;
  colours: RockColours;
}

const rockWall = ({ size: [width, height], bump, colours: { dark, light, low } }: Wall) => {
  const geometry = new PlaneGeometry(width, height, Math.round(width / 3), 5);
  const { position } = geometry.attributes;
  const colours = new Float32Array((position?.count ?? 0) * 3);
  const lowColour = new Color(low);

  for (let index = 0; index < (position?.count ?? 0); index += 1) {
    const up = (position?.getY(index) ?? 0) / height + 0.5;

    position?.setZ(index, scatter(index + width) * bump);

    new Color(dark)
      .lerp(new Color(light), scatter(index + 0.5))
      .lerp(lowColour, Math.max(0, 0.9 - up * 1.9))
      .toArray(colours, index * 3);
  }

  geometry.setAttribute('color', new BufferAttribute(colours, 3));

  return geometry;
};

/** A rough wall of flat facets, in rock or in ice. */
export function RockWall({ size: [width, height], bump, colours }: Wall) {
  const geometry = useMemo(
    () => rockWall({ size: [width, height], bump, colours }),
    [width, height, bump, colours],
  );

  return (
    <mesh renderOrder={2} geometry={geometry}>
      <meshLambertMaterial vertexColors flatShading side={DoubleSide} />
    </mesh>
  );
}
