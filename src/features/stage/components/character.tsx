import { useFrame } from '@react-three/fiber';
import { useRef, type ReactNode } from 'react';
import { MathUtils, type Group } from 'three';

import { COLOURS } from '@/features/character/lib/drawing';
import { lookDuring } from '@/features/character/lib/gesture-look';
import type { Look } from '@/features/character/lib/look';
import { REACTION_TIMES } from '@/features/game/lib/reactions';
import type { TvPlayer } from '@/features/game/lib/round-view';
import { handsOf } from '@/features/stage/lib/hands';
import { poseOf, type Part } from '@/features/stage/lib/motion';
import { gestureHandsOf, moveOf } from '@/features/stage/lib/reactions/gestures';
import { useReactionClock } from '@/features/stage/lib/reactions/use-reaction-clock';
import { useStepClock } from '@/features/stage/lib/use-step-clock';

import { Face } from './face';
import { Hat } from './hat';
import { Label } from './label';
import { Tears } from './reactions/tears';

const HEAD = 0.55;
const GLIDE = 12;
const GESTURE_GLIDE = 24;

export function Character({
  name,
  look,
  gesture,
  isGhost,
  part,
  children,
}: {
  name: string;
  look: Look;
  gesture: TvPlayer['gesture'];
  /** Their phone is disconnected */
  isGhost: boolean;
  part: Part;
  /** What moves with them */
  children: ReactNode;
}) {
  const { colour, hat, face } = lookDuring(look, gesture?.gesture);
  const { paint } = COLOURS[colour];
  const opacity = isGhost ? 0.3 : 1;
  const groupRef = useRef<Group>(null);
  const bodyRef = useRef<Group>(null);
  const handsRef = useRef<Group>(null);
  const secondsAt = useStepClock(part.step);
  const gestureSecondsAt = useReactionClock(gesture, REACTION_TIMES.gesture);

  useFrame(({ clock }, delta) => {
    const seconds = secondsAt(clock.elapsedTime);
    const pose = poseOf(part, seconds);

    groupRef.current?.position.set(pose.x, pose.y, pose.z);

    groupRef.current?.rotation.set(pose.lean, 0, pose.roll);

    const gestureSeconds = gestureSecondsAt(clock.elapsedTime);
    const move = moveOf(gesture?.gesture ?? null, gestureSeconds);

    bodyRef.current?.position.set(move.x, move.y, 0);

    bodyRef.current?.rotation.set(move.lean, move.turn, move.roll);

    const width = move.size / Math.sqrt(pose.squash);

    bodyRef.current?.scale.set(width, move.size * move.squash * pose.squash, width);

    const hands =
      gesture === null ? handsOf(part, seconds) : gestureHandsOf(gesture.gesture, gestureSeconds);

    const glide = gesture === null ? GLIDE : GESTURE_GLIDE;

    for (const [index, [x, y, z]] of hands.entries()) {
      const at = handsRef.current?.children[index]?.position;

      at?.set(
        MathUtils.damp(at.x, x, glide, delta),
        MathUtils.damp(at.y, y, glide, delta),
        MathUtils.damp(at.z, z, glide, delta),
      );
    }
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
        {gesture?.gesture === 'cry' && <Tears secondsAt={gestureSecondsAt} />}
      </group>
      <Label text={name} width={2.2} height={2.95} />
      {children}
    </group>
  );
}
