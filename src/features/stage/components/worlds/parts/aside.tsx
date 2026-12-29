import { useFrame } from '@react-three/fiber';
import { use, useRef, type ReactNode } from 'react';
import { MathUtils, type Group } from 'three';

import { SetContext } from '@/features/stage/lib/set-context';

const ROOM = 4.5;
const SPEED = 3;

/** What stands at a side of the world, and moves away when the blocks need the room. */
export function Aside({ side, children }: { side: -1 | 1; children: ReactNode }) {
  const groupRef = useRef<Group>(null);
  const { isWide } = use(SetContext);

  useFrame((_, delta) => {
    const position = groupRef.current?.position;

    position?.setX(MathUtils.damp(position.x, isWide ? side * ROOM : 0, SPEED, delta));
  });

  return <group ref={groupRef}>{children}</group>;
}
