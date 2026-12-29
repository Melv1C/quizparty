import { useMemo, type ReactNode } from 'react';
import { BufferAttribute, Color, DoubleSide, PlaneGeometry } from 'three';

import { scatter } from '@/features/stage/lib/scatter';
import { WALL } from '@/features/stage/lib/worlds/walls';

import { Walls } from './walls';

const BUMP = 2.2;

interface RockColours {
  dark: string;
  light: string;
  low: string;
}

interface Rock {
  size: [width: number, height: number];
  colours: RockColours;
}

const rockWall = ({ size: [width, height], colours: { dark, light, low } }: Rock) => {
  const geometry = new PlaneGeometry(width, height, Math.round(width / 3), 5);
  const { position } = geometry.attributes;
  const colours = new Float32Array((position?.count ?? 0) * 3);
  const lowColour = new Color(low);

  for (let index = 0; index < (position?.count ?? 0); index += 1) {
    const up = (position?.getY(index) ?? 0) / height + 0.5;

    position?.setZ(index, scatter(index + width) * BUMP);

    new Color(dark)
      .lerp(new Color(light), scatter(index + 0.5))
      .lerp(lowColour, Math.max(0, 0.9 - up * 1.9))
      .toArray(colours, index * 3);
  }

  geometry.setAttribute('color', new BufferAttribute(colours, 3));

  return geometry;
};

function RockWall({ size: [width, height], colours }: Rock) {
  const geometry = useMemo(
    () => rockWall({ size: [width, height], colours }),
    [width, height, colours],
  );

  return (
    <mesh renderOrder={2} geometry={geometry}>
      <meshLambertMaterial vertexColors flatShading side={DoubleSide} />
    </mesh>
  );
}

/** Rough walls of flat facets around a world, in rock or in ice. `low` is the colour at their foot. */
export function RockWalls({
  height = WALL.height,
  colours,
  children,
}: {
  height?: number;
  colours: RockColours;
  /** What runs down the back wall */
  children?: ReactNode;
}) {
  return (
    <Walls
      height={height}
      recess={1}
      back={
        <>
          <RockWall size={[2 * WALL.side, height]} colours={colours} />
          <group position-z={BUMP}>{children}</group>
        </>
      }
      flank={<RockWall size={[WALL.length + 2, height]} colours={colours} />}
    />
  );
}
