import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import type { Group } from 'three';

import { PAINT } from '@/lib/paint';

import { Billboard } from './billboard';

const SIZE = { width: 200, height: 200 };
const WIDTH = 1.7;

const drawMark = (context: CanvasRenderingContext2D) => {
  context.beginPath();

  context.moveTo(30, 40);

  context.lineTo(170, 40);

  context.lineTo(100, 165);

  context.closePath();

  context.lineJoin = 'round';
  context.lineWidth = 56;
  context.strokeStyle = PAINT.ink;

  context.stroke();

  context.lineWidth = 28;
  context.strokeStyle = '#ffffff';

  context.stroke();

  context.fillStyle = PAINT.wall;

  context.fill();
};

/** The arrow over the player's own character, large enough to find it on a phone. */
export function Mark({ height }: { height: number }) {
  const groupRef = useRef<Group>(null);

  useFrame(({ clock }) => {
    groupRef.current?.position.setY(
      height + WIDTH / 2 + Math.abs(Math.sin(clock.elapsedTime * 3)) * 0.3,
    );
  });

  return (
    <group ref={groupRef}>
      <Billboard size={SIZE} width={WIDTH} draw={drawMark} />
    </group>
  );
}
