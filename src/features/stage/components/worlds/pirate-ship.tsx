import { useMemo } from 'react';
import { DoubleSide, PlaneGeometry } from 'three';

import { roundedBox } from '@/features/stage/lib/geometry';
import { useDrawnTexture } from '@/features/stage/lib/texture';
import { PAINT } from '@/lib/paint';

const WOOD = { dark: '#7a4527', light: '#94582f', mast: '#6b3d24' };
const IRON = { dark: '#2b2838', light: '#4a4560' };
const FLAG = '#2a2436';

const HULL = { width: 46, planks: 5, plank: 2.1, bottom: -7.4 };
const DECK = HULL.bottom + HULL.planks * HULL.plank;

const TILE = { width: 256, height: 256 };

const drawStripes = (context: CanvasRenderingContext2D) => {
  for (let stripe = 0; stripe < 8; stripe += 1) {
    context.fillStyle = stripe % 2 === 0 ? PAINT.cream : PAINT.coral;

    context.fillRect(stripe * 32, 0, 32, 256);
  }
};

const drawSkull = (context: CanvasRenderingContext2D) => {
  context.fillStyle = FLAG;

  context.fillRect(0, 0, 256, 256);

  context.translate(38, 0);

  context.scale(0.7, 1);

  context.strokeStyle = PAINT.cream;
  context.fillStyle = PAINT.cream;
  context.lineWidth = 18;
  context.lineCap = 'round';

  context.beginPath();

  context.moveTo(58, 150);

  context.lineTo(198, 222);

  context.moveTo(198, 150);

  context.lineTo(58, 222);

  context.stroke();

  context.beginPath();

  context.arc(128, 104, 58, 0, 2 * Math.PI);

  context.roundRect(96, 130, 64, 50, 12);

  context.fill();

  context.fillStyle = FLAG;

  context.beginPath();

  context.arc(106, 108, 16, 0, 2 * Math.PI);

  context.arc(150, 108, 16, 0, 2 * Math.PI);

  context.fill();

  for (const x of [111, 125, 139]) {
    context.fillRect(x, 158, 5, 22);
  }
};

const fullSail = (width: number, height: number) => {
  const geometry = new PlaneGeometry(width, height, 10, 6);
  const { position } = geometry.attributes;

  for (let index = 0; index < (position?.count ?? 0); index += 1) {
    const across = (position?.getX(index) ?? 0) / width;
    const up = (position?.getY(index) ?? 0) / height;

    position?.setZ(index, Math.cos(across * Math.PI) * Math.cos(up * Math.PI) * 1.8);
  }

  geometry.computeVertexNormals();

  return geometry;
};

function Mast({
  x,
  sail: [width, height],
  draw,
}: {
  x: number;
  sail: [width: number, height: number];
  draw: (context: CanvasRenderingContext2D) => void;
}) {
  const texture = useDrawnTexture(TILE, draw);
  const geometry = useMemo(() => fullSail(width, height), [width, height]);

  return (
    <group position={[x, DECK + 0.9, -3]}>
      <mesh position-y={height / 2}>
        <cylinderGeometry args={[0.4, 0.55, height + 4, 12]} />
        <meshLambertMaterial color={WOOD.mast} />
      </mesh>
      {[0, height].map(y => (
        <mesh key={y} position={[0, y, 0.5]} rotation-z={Math.PI / 2}>
          <cylinderGeometry args={[0.24, 0.24, width + 1, 10]} />
          <meshLambertMaterial color={WOOD.mast} />
        </mesh>
      ))}
      <mesh geometry={geometry} position={[0, height / 2, 0.6]}>
        <meshLambertMaterial map={texture} side={DoubleSide} />
      </mesh>
    </group>
  );
}

const CANNONS = [-18, -11, -4, 4, 11, 18];

function Cannon({ x }: { x: number }) {
  return (
    <group position={[x, 1.1, 0.9]}>
      <mesh geometry={roundedBox([2.3, 1.9, 0.4], 0.12)}>
        <meshLambertMaterial color={PAINT.sun} />
      </mesh>
      <mesh position-z={0.25} geometry={roundedBox([1.7, 1.35, 0.1], 0.04)}>
        <meshLambertMaterial color={IRON.dark} />
      </mesh>
      <mesh position-z={0.9} rotation-x={Math.PI / 2}>
        <cylinderGeometry args={[0.42, 0.5, 1.6, 16]} />
        <meshLambertMaterial color={IRON.light} />
      </mesh>
      <mesh position-z={1.72}>
        <circleGeometry args={[0.28, 16]} />
        <meshLambertMaterial color={IRON.dark} />
      </mesh>
    </group>
  );
}

/** The side of a big pirate ship, with its cannons and its sails. */
export function PirateShip() {
  return (
    <>
      {Array.from({ length: HULL.planks }, (_, index) => (
        <mesh
          key={index}
          position={[0, HULL.bottom + (index + 0.5) * HULL.plank, index * 0.08]}
          geometry={roundedBox([HULL.width + index * 0.8, HULL.plank, 1.6], 0.25)}
        >
          <meshLambertMaterial color={index % 2 === 0 ? WOOD.dark : WOOD.light} />
        </mesh>
      ))}
      <mesh position={[0, DECK + 0.3, 0.3]} geometry={roundedBox([HULL.width + 5, 0.8, 2.4], 0.3)}>
        <meshLambertMaterial color={PAINT.sun} />
      </mesh>
      {CANNONS.map(x => (
        <Cannon key={x} x={x} />
      ))}
      <Mast x={-14.5} sail={[11, 5]} draw={drawStripes} />
      <Mast x={0} sail={[8, 5.4]} draw={drawSkull} />
      <Mast x={14.5} sail={[11, 5]} draw={drawStripes} />
    </>
  );
}
