import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import type { Group } from 'three';

import { COLOURS } from '@/features/character/lib/drawing';
import type { Look } from '@/features/character/lib/look';
import { poseOf, type Part } from '@/features/stage/lib/motion';
import { useStepClock } from '@/features/stage/lib/use-step-clock';

import { Face } from './face';
import { Hat } from './hat';
import { Label } from './label';
import { Sign } from './sign';

const HEAD = 0.55;

/** A player on the stage, with their name above their head, and the answer they gave. */
export function Character({
  name,
  number,
  sign,
  look: { colour, hat, face },
  isGhost,
  part,
}: {
  name: string;
  number: string | null;
  sign: { text: string; isRight: boolean } | null;
  look: Look;
  /** Their phone is disconnected */
  isGhost: boolean;
  part: Part;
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
      {number !== null && <Label text={number} width={3.4} height={3.6} />}
      {sign !== null && <Sign {...sign} />}
    </group>
  );
}
