import { useFrame } from '@react-three/fiber';
import { use, useRef } from 'react';
import { MathUtils, RepeatWrapping, type MeshBasicMaterial } from 'three';

import { useDrawnTexture } from '@/features/stage/lib/texture';
import { SuspenseContext } from '@/features/stage/lib/worlds/ambience';
import { TILE } from '@/features/stage/lib/worlds/flow-drawings';

const DIM = 0.5;

/** A surface of lava, water or chocolate, which flows along its height. */
export function Flow({
  size: [width, height],
  tile,
  speed,
  draw,
  glows = false,
}: {
  size: [width: number, height: number];
  /** The size of one tile of the drawing */
  tile: number;
  /** In tiles per second */
  speed: number;
  /** One tile, whose edges match */
  draw: (context: CanvasRenderingContext2D) => void;
  /** Whether it stays bright when the light is low */
  glows?: boolean;
}) {
  const materialRef = useRef<MeshBasicMaterial>(null);
  const suspenseRef = use(SuspenseContext);
  const texture = useDrawnTexture(TILE, draw);

  useFrame(({ clock }) => {
    const { color, map } = materialRef.current ?? {};

    color?.setScalar(glows ? 1 : MathUtils.lerp(1, DIM, suspenseRef.current));

    map?.offset.setY((clock.elapsedTime * speed) % 1);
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
