import { useFrame } from '@react-three/fiber';
import { useCallback, useRef } from 'react';
import { Color, MathUtils, RepeatWrapping, type MeshBasicMaterial } from 'three';

import { scatter } from '@/features/stage/lib/scatter';
import { useDrawnTexture } from '@/features/stage/lib/texture';

export interface FlowColours {
  /** The plates */
  deep: string;
  /** Around the plates */
  middle: string;
  /** Between the plates */
  bright: string;
}

const TILE = { width: 256, height: 256 };

const PLATES = Array.from({ length: 14 }, (_, index) => ({
  x: scatter(index + 0.25) * TILE.width,
  y: scatter(index + 0.75) * TILE.height,
}));

const wrapped = (distance: number, length: number) =>
  Math.min(Math.abs(distance), length - Math.abs(distance));

const crackAt = (x: number, y: number) => {
  let nearest = Infinity;
  let second = Infinity;

  for (const plate of PLATES) {
    const distance = Math.hypot(
      wrapped(x - plate.x, TILE.width),
      wrapped(y - plate.y, TILE.height),
    );

    if (distance < nearest) {
      second = nearest;

      nearest = distance;
    } else if (distance < second) {
      second = distance;
    }
  }

  return second - nearest;
};

const drawPlates = (context: CanvasRenderingContext2D, { deep, middle, bright }: FlowColours) => {
  const image = context.createImageData(TILE.width, TILE.height);
  const colour = new Color();
  const around = new Color(middle);
  const plate = new Color(deep);

  for (let index = 0; index < TILE.width * TILE.height; index += 1) {
    const crack = crackAt(index % TILE.width, Math.floor(index / TILE.width));

    colour
      .set(bright)
      .lerp(around, MathUtils.smoothstep(crack, 4, 7))
      .lerp(plate, MathUtils.smoothstep(crack, 14, 17));

    const { r, g, b } = colour.convertLinearToSRGB();

    image.data.set([r * 255, g * 255, b * 255, 255], index * 4);
  }

  context.putImageData(image, 0, 0);
};

/** A surface of lava or water, which flows along its height. */
export function Flow({
  size: [width, height],
  tile,
  speed,
  colours,
}: {
  size: [width: number, height: number];
  /** The size of one tile of the drawing */
  tile: number;
  /** In tiles per second */
  speed: number;
  colours: FlowColours;
}) {
  const materialRef = useRef<MeshBasicMaterial>(null);

  const draw = useCallback(
    (context: CanvasRenderingContext2D) => {
      drawPlates(context, colours);
    },
    [colours],
  );

  const texture = useDrawnTexture(TILE, draw);

  useFrame(({ clock }) => {
    materialRef.current?.map?.offset.setY((clock.elapsedTime * speed) % 1);
  });

  return (
    <mesh renderOrder={2}>
      <planeGeometry args={[width, height]} />
      <meshBasicMaterial
        ref={materialRef}
        map={texture}
        map-wrapS={RepeatWrapping}
        map-wrapT={RepeatWrapping}
        map-repeat={[width / tile, height / tile]}
      />
    </mesh>
  );
}
