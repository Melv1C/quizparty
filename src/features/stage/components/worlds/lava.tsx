import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import {
  Color,
  MathUtils,
  Matrix4,
  RepeatWrapping,
  type InstancedMesh,
  type MeshBasicMaterial,
} from 'three';

import { PIT } from '@/features/stage/lib/layout';
import { splashOf, type Part } from '@/features/stage/lib/motion';
import { scatter } from '@/features/stage/lib/scatter';
import { useDrawnTexture } from '@/features/stage/lib/texture';
import { useStepClock } from '@/features/stage/lib/use-step-clock';

import { Puffs } from './puffs';

const LAVA = { deep: '#b8301c', hot: '#ff7a1a', bright: '#ffc02e' };
const SURFACE = -PIT.depth + 0.4;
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

const drawLava = (context: CanvasRenderingContext2D) => {
  const image = context.createImageData(TILE.width, TILE.height);
  const colour = new Color();
  const hot = new Color(LAVA.hot);
  const plate = new Color(LAVA.deep);

  for (let index = 0; index < TILE.width * TILE.height; index += 1) {
    const crack = crackAt(index % TILE.width, Math.floor(index / TILE.width));

    colour
      .set(LAVA.bright)
      .lerp(hot, MathUtils.smoothstep(crack, 4, 7))
      .lerp(plate, MathUtils.smoothstep(crack, 14, 17));

    const { r, g, b } = colour.convertLinearToSRGB();

    image.data.set([r * 255, g * 255, b * 255, 255], index * 4);
  }

  context.putImageData(image, 0, 0);
};

/** A surface of lava, which flows along its height. */
export function LavaFlow({
  size: [width, height],
  tile,
  speed,
}: {
  size: [width: number, height: number];
  /** The size of one tile of the drawing */
  tile: number;
  /** In tiles per second */
  speed: number;
}) {
  const materialRef = useRef<MeshBasicMaterial>(null);
  const texture = useDrawnTexture(TILE, drawLava);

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

const somewhere = (seed: number) =>
  [(scatter(seed) - 0.5) * 48, SURFACE, PIT.back + 1 + scatter(seed + 0.4) * 30] satisfies [
    number,
    number,
    number,
  ];

const BUBBLES = Array.from({ length: 36 }, (_, index) => somewhere(index + 0.2));
const SPARKS = Array.from({ length: 40 }, (_, index) => somewhere(index + 0.7));

const DROPS = Array.from({ length: 90 }, (_, index) => ({
  spot: somewhere(index + 0.5),
  bounce: 0.5 + scatter(index + 0.9),
  size: 0.25 + scatter(index + 0.1) * 0.6,
}));

const matrix = new Matrix4();

/** The lake of lava at the bottom of the crater, which splashes when the wrong platforms land in it. */
export function Lava({ step }: { step: Part['step'] }) {
  const dropsRef = useRef<InstancedMesh>(null);
  const secondsAt = useStepClock(step);

  useFrame(({ clock }) => {
    const splash = step === 'reveal' ? splashOf(secondsAt(clock.elapsedTime)) : 0;

    if (dropsRef.current === null) {
      return;
    }

    dropsRef.current.visible = splash > 0;

    if (splash === 0) {
      return;
    }

    for (const [index, { spot, bounce, size }] of DROPS.entries()) {
      const [x, y, z] = spot;

      matrix.makeScale(size, size, size).setPosition(x, y - size + splash * bounce, z);

      dropsRef.current.setMatrixAt(index, matrix);
    }

    dropsRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <>
      <group position-y={SURFACE} rotation-x={-Math.PI / 2}>
        <LavaFlow size={[60, 70]} tile={14} speed={0.02} />
      </group>
      <Puffs spots={BUBBLES} size={0.8} rise={0.3} seconds={3} colour={LAVA.bright} />
      <Puffs spots={SPARKS} size={0.13} rise={13} seconds={6} colour={LAVA.bright} />
      <instancedMesh
        ref={dropsRef}
        args={[undefined, undefined, DROPS.length]}
        frustumCulled={false}
        visible={false}
      >
        <sphereGeometry args={[1, 12, 8]} />
        <meshLambertMaterial color={LAVA.bright} emissive={LAVA.hot} emissiveIntensity={0.4} />
      </instancedMesh>
    </>
  );
}
