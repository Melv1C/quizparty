import { useFrame } from '@react-three/fiber';
import { useRef, type ReactNode } from 'react';
import type { Group } from 'three';

import { COLOURS } from '@/features/character/lib/drawing';
import type { Look } from '@/features/character/lib/look';
import { poseOf, type Part } from '@/features/stage/lib/motion';
import { useStepClock } from '@/features/stage/lib/use-step-clock';

import { Face } from './face';
import { Hat } from './hat';
import { Label } from './label';

const HEAD = 0.55;

export function Character({
  name,
  look: { colour, hat, face },
  isGhost,
  part,
  children,
}: {
  name: string;
  look: Look;
  /** Their phone is disconnected */
  isGhost: boolean;
  part: Part;
  /** What moves with them */
  children: ReactNode;
}) {
  const { paint } = COLOURS[colour];
  const opacity = isGhost ? 0.3 : 1;
  const groupRef = useRef<Group>(null);
  const secondsAt = useStepClock(part.step);

  useFrame(({ clock }) => {
    const pose = poseOf(part, secondsAt(clock.elapsedTime));

    groupRef.current?.position.set(pose.x, pose.y, pose.z);

    groupRef.current?.rotation.set(pose.lean, 0, pose.roll);
  });

  return (
    <group ref={groupRef} position={[part.home[0], 100, part.home[1]]}>
      <mesh castShadow position-y={0.75}>
        <capsuleGeometry args={[0.45, 0.6, 5, 14]} />
        <meshLambertMaterial color={paint} transparent opacity={opacity} />
      </mesh>
      <group position-y={1.75} rotation-x={-0.25} scale={HEAD}>
        <mesh castShadow>
          <sphereGeometry args={[1, 20, 14]} />
          <meshLambertMaterial color={paint} transparent opacity={opacity} />
        </mesh>
        <Face face={face} opacity={opacity} />
        <Hat hat={hat} opacity={opacity} />
      </group>
      <Label text={name} width={2.2} height={2.95} />
      {children}
    </group>
  );
}
