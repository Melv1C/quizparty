import { useFrame } from '@react-three/fiber';
import { useEffect, useRef, type ReactNode } from 'react';
import type { Group } from 'three';

import { COLOURS } from '@/features/character/lib/drawing';
import type { Look } from '@/features/character/lib/look';
import { Hands } from '@/features/reactions-prototype/hands';
import { reactionPose, resurface } from '@/features/reactions-prototype/motion';
import { Reactions, useEffectsOf } from '@/features/reactions-prototype/on-stage';
import { bodies, effectsOf } from '@/features/reactions-prototype/store';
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
  bubbleHeight,
  children,
}: {
  name: string;
  look: Look;
  /** Their phone is disconnected */
  isGhost: boolean;
  part: Part;
  bubbleHeight: number;
  /** What moves with them */
  children: ReactNode;
}) {
  const { gesture } = useEffectsOf(name);
  const paint = gesture?.gesture === 'rage' ? '#ff2a1a' : COLOURS[colour].paint;
  const shownFace = {
    laugh: 'laughing',
    rage: 'grumpy',
    dance: 'happy',
    clap: 'happy',
    wave: 'happy',
    cry: 'grumpy',
    tease: face,
  } as const;
  const opacity = isGhost ? 0.3 : 1;
  const groupRef = useRef<Group>(null);
  const bodyRef = useRef<Group>(null);
  const secondsAt = useStepClock(part.step);

  useEffect(() => {
    const group = groupRef.current;

    if (group !== null) {
      bodies.set(name, group);
    }
  }, [name]);

  useFrame(({ clock }) => {
    const seconds = secondsAt(clock.elapsedTime);
    const played = poseOf(part, seconds);
    const hasFallen = part.step === 'reveal' && part.outcome === 'falls';
    const pose = hasFallen ? resurface(played, seconds, part.target[0]) : played;
    const { x, y, lean, turn, roll, scale, squash } = reactionPose(effectsOf(name));

    bodyRef.current?.position.set(x, y, 0);

    bodyRef.current?.rotation.set(lean, turn, roll);

    bodyRef.current?.scale.set(scale, scale * squash, scale);

    groupRef.current?.position.set(pose.x, pose.y, pose.z);

    groupRef.current?.rotation.set(pose.lean, 0, pose.roll);
  });

  return (
    <group ref={groupRef} position={[part.home[0], 100, part.home[1]]}>
      <group ref={bodyRef}>
        <mesh castShadow position-y={0.75}>
          <capsuleGeometry args={[0.45, 0.6, 5, 14]} />
          <meshLambertMaterial color={paint} transparent opacity={opacity} />
        </mesh>
        <group position-y={1.75} rotation-x={-0.25} scale={HEAD}>
          <mesh castShadow>
            <sphereGeometry args={[1, 20, 14]} />
            <meshLambertMaterial color={paint} transparent opacity={opacity} />
          </mesh>
          <Face face={gesture === null ? face : shownFace[gesture.gesture]} opacity={opacity} />
          <Hat hat={hat} opacity={opacity} />
        </group>
        <Hands name={name} part={part} paint={paint} opacity={opacity} secondsAt={secondsAt} />
      </group>
      <Label text={name} width={2.2} height={2.95} />
      <Reactions name={name} height={bubbleHeight} />
      {children}
    </group>
  );
}
