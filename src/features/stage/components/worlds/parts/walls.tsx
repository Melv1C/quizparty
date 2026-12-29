import type { ReactNode } from 'react';

import { PIT } from '@/features/stage/lib/platforms';
import { WALL, wallTopOf } from '@/features/stage/lib/worlds/walls';

/** The walls around a world, open at the front. Each is drawn around its own middle, and faces the inside. */
export function Walls({
  height = WALL.height,
  recess = 0,
  back,
  flank,
}: {
  height?: number;
  /** How far behind the edge of the pit the back wall stands */
  recess?: number;
  back: ReactNode;
  flank: ReactNode;
}) {
  const y = wallTopOf(height) - height / 2;

  return (
    <>
      <group position={[0, y, PIT.back - recess]}>{back}</group>
      {[-1, 1].map(side => (
        <group
          key={side}
          position={[side * WALL.side, y, PIT.back + WALL.length / 2]}
          rotation-y={(-side * Math.PI) / 2}
        >
          {flank}
        </group>
      ))}
    </>
  );
}
