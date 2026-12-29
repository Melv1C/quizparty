import { useFrame } from '@react-three/fiber';
import { use, useRef, type ReactNode } from 'react';
import { MathUtils, type Group } from 'three';

import { AsideContext } from '@/features/stage/lib/ambience';

const ROOM = 4.5;
const SPEED = 3;

/** What stands at a side of the world, and moves away when the blocks need the room. */
export function Aside({ side, children }: { side: -1 | 1; children: ReactNode }) {
  const groupRef = useRef<Group>(null);
  const isAside = use(AsideContext);

  useFrame((_, delta) => {
    const position = groupRef.current?.position;

    position?.setX(MathUtils.damp(position.x, isAside ? side * ROOM : 0, SPEED, delta));
  });

  return <group ref={groupRef}>{children}</group>;
}
