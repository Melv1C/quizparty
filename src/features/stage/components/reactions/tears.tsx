import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import type { Group } from 'three';

import { REACTION_TIMES } from '@/features/game/lib/reactions';
import { PAINT } from '@/lib/paint';

const TEARS = Array.from({ length: 10 }, (_, index) => index);
const FLIGHT_SECONDS = 0.8;
const FIRST_SECONDS = 0.25;
const LAST_SECONDS = REACTION_TIMES.gesture / 1000 - 0.2;

/** The tears that spring from the eyes of a character, `secondsAt` after it began to cry. */
export function Tears({ secondsAt }: { secondsAt: (elapsed: number) => number }) {
  const groupRef = useRef<Group>(null);

  useFrame(({ clock }) => {
    const seconds = secondsAt(clock.elapsedTime);

    for (const [index, tear] of (groupRef.current?.children ?? []).entries()) {
      const age = (seconds + (index * FLIGHT_SECONDS) / TEARS.length) % FLIGHT_SECONDS;
      const side = index % 2 === 0 ? -1 : 1;

      tear.position.set(
        side * (0.3 + age * 1.7),
        1.9 + age * 2.2 - age * age * 5.5,
        0.6 + age * 0.4,
      );

      tear.visible = seconds > FIRST_SECONDS && seconds < LAST_SECONDS;
    }
  });

  return (
    <group ref={groupRef}>
      {TEARS.map(index => (
        <mesh key={index} visible={false}>
          <sphereGeometry args={[0.16, 10, 8]} />
          <meshLambertMaterial color={PAINT.sky} />
        </mesh>
      ))}
    </group>
  );
}
