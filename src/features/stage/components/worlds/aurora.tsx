import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import {
  AdditiveBlending,
  Color,
  DoubleSide,
  PlaneGeometry,
  RepeatWrapping,
  type MeshBasicMaterial,
} from 'three';

import { useDrawnTexture } from '@/features/stage/lib/texture';

const TILE = { width: 256, height: 128 };
const LIGHT = { low: new Color('#3dffa0'), high: new Color('#b04dff') };

const drawCurtain = (context: CanvasRenderingContext2D) => {
  const colour = new Color();

  for (let x = 0; x < TILE.width; x += 1) {
    const around = (x / TILE.width) * 2 * Math.PI;
    const streak = 0.6 + 0.25 * Math.sin(around * 5) + 0.15 * Math.sin(around * 13 + 1);

    for (let y = 0; y < TILE.height; y += 1) {
      const up = 1 - y / TILE.height;
      const strength = streak * Math.min(1, up * 5) * (1 - up) ** 1.4;

      colour.copy(LIGHT.low).lerp(LIGHT.high, up);

      context.fillStyle = `#${colour.multiplyScalar(strength).getHexString()}`;

      context.fillRect(x, y, 1, 1);
    }
  }
};

const curtain = (width: number, height: number) => {
  const geometry = new PlaneGeometry(width, height, 48, 1);
  const { position } = geometry.attributes;

  for (let index = 0; index < (position?.count ?? 0); index += 1) {
    const x = position?.getX(index) ?? 0;

    position?.setY(index, (position.getY(index) ?? 0) + Math.sin(x * 0.17) * 1.3);

    position?.setZ(index, Math.sin(x * 0.3) * 1.5);
  }

  return geometry;
};

/** Northern lights: a curtain of light that slides across the sky. */
export function Aurora({ size: [width, height] }: { size: [width: number, height: number] }) {
  const materialRef = useRef<MeshBasicMaterial>(null);
  const texture = useDrawnTexture(TILE, drawCurtain);
  const geometry = useMemo(() => curtain(width, height), [width, height]);

  useFrame(({ clock }) => {
    materialRef.current?.map?.offset.setX(Math.sin(clock.elapsedTime * 0.08) * 0.6);
  });

  return (
    <mesh geometry={geometry}>
      <meshBasicMaterial
        ref={materialRef}
        map={texture}
        map-wrapS={RepeatWrapping}
        blending={AdditiveBlending}
        transparent
        depthWrite={false}
        side={DoubleSide}
      />
    </mesh>
  );
}
