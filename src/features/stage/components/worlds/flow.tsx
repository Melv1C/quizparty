import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import { RepeatWrapping, type MeshBasicMaterial } from 'three';

import { TILE } from '@/features/stage/lib/flow-drawings';
import { useDrawnTexture } from '@/features/stage/lib/texture';

/** A surface of lava, water or chocolate, which flows along its height. */
export function Flow({
  size: [width, height],
  tile,
  speed,
  draw,
}: {
  size: [width: number, height: number];
  /** The size of one tile of the drawing */
  tile: number;
  /** In tiles per second */
  speed: number;
  /** One tile, whose edges match */
  draw: (context: CanvasRenderingContext2D) => void;
}) {
  const materialRef = useRef<MeshBasicMaterial>(null);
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
