import { useFrame } from '@react-three/fiber';
import { useRef, type ReactNode } from 'react';
import { MathUtils, type Group } from 'three';

import { COLOURS } from '@/features/character/lib/drawing';
import type { Look } from '@/features/character/lib/look';
import { handsOf } from '@/features/stage/lib/hands';
import { poseOf, type Part } from '@/features/stage/lib/motion';
import { useStepClock } from '@/features/stage/lib/use-step-clock';

import { Face } from './face';
import { Hat } from './hat';
import { Label } from './label';

const HEAD = 0.55;
const GLIDE = 12;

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
  const handsRef = useRef<Group>(null);
  const secondsAt = useStepClock(part.step);

  useFrame(({ clock }, delta) => {
    const seconds = secondsAt(clock.elapsedTime);
    const pose = poseOf(part, seconds);

    groupRef.current?.position.set(pose.x, pose.y, pose.z);

    groupRef.current?.rotation.set(pose.lean, 0, pose.roll);

    for (const [index, [x, y, z]] of handsOf(part, seconds).entries()) {
      const at = handsRef.current?.children[index]?.position;

      at?.set(
        MathUtils.damp(at.x, x, GLIDE, delta),
        MathUtils.damp(at.y, y, GLIDE, delta),
        MathUtils.damp(at.z, z, GLIDE, delta),
      );
    }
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
      <group ref={handsRef}>
        {['left', 'right'].map(side => (
          <mesh key={side} castShadow position-y={0.85}>
            <sphereGeometry args={[0.23, 12, 10]} />
            <meshLambertMaterial color={paint} transparent opacity={opacity} />
          </mesh>
        ))}
      </group>
      <Label text={name} width={2.2} height={2.95} />
      {children}
    </group>
  );
}
