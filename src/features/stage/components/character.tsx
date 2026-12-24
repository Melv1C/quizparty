import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import type { Group } from 'three';

import { poseOf, type Part } from '@/features/stage/lib/motion';
import { useStepClock } from '@/features/stage/lib/use-step-clock';

import { Label } from './label';
import { Sign } from './sign';

/** A player on the stage, with their name above their head, and the answer they gave. */
export function Character({
  name,
  number,
  sign,
  colour,
  isGhost,
  part,
}: {
  name: string;
  number: string | null;
  sign: { text: string; isRight: boolean } | null;
  colour: string;
  /** Their phone is disconnected */
  isGhost: boolean;
  part: Part;
}) {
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
        <capsuleGeometry args={[0.45, 0.6]} />
        <meshStandardMaterial color={colour} transparent opacity={isGhost ? 0.3 : 1} />
      </mesh>
      <mesh castShadow position-y={1.75}>
        <sphereGeometry args={[0.4]} />
        <meshStandardMaterial color={colour} transparent opacity={isGhost ? 0.3 : 1} />
      </mesh>
      <Label text={name} width={2.2} height={2.5} />
      {number !== null && <Label text={number} width={3.4} height={3.15} />}
      {sign !== null && <Sign {...sign} />}
    </group>
  );
}
