import { useFrame } from '@react-three/fiber';
import { useRef, type ReactNode } from 'react';
import { MathUtils, type Group } from 'three';

import { COLOURS } from '@/features/character/lib/drawing';
import type { Look } from '@/features/character/lib/look';
import { lookDuring } from '@/features/game/lib/gesture-look';
import { REACTION_TIMES } from '@/features/game/lib/reactions';
import type { TvPlayer } from '@/features/game/lib/round-view';
import { bodyOf, HEAD } from '@/features/stage/lib/geometry';
import { handsOf } from '@/features/stage/lib/hands';
import { NAME_WIDTH } from '@/features/stage/lib/layout';
import { poseOf } from '@/features/stage/lib/motion';
import type { Part } from '@/features/stage/lib/part';
import { gestureHandsOf, moveOf } from '@/features/stage/lib/reactions/gestures';
import { useReactionClock } from '@/features/stage/lib/reactions/use-reaction-clock';
import { addRim } from '@/features/stage/lib/render/shine';
import { useStepClock } from '@/features/stage/lib/use-clock';

import { Face } from './face';
import { Footing } from './ground/footing';
import { Label } from './label';
import { Tears } from './reactions/tears';

const GLIDE = 12;
const GESTURE_GLIDE = 24;

export function Character({
  name,
  look,
  gesture,
  isGhost,
  part,
  lift,
  children,
}: {
  name: string;
  look: Look;
  gesture: TvPlayer['gesture'];
  /** Their phone is disconnected */
  isGhost: boolean;
  part: Part;
  /** How much higher than usual their name is */
  lift: number;
  /** What moves with them */
  children: ReactNode;
}) {
  const { colour, hat, face } = lookDuring(look, gesture?.gesture);
  const { paint } = COLOURS[colour];
  const opacity = isGhost ? 0.3 : 1;
  const groupRef = useRef<Group>(null);
  const bodyRef = useRef<Group>(null);
  const handsRef = useRef<Group>(null);
  const restRef = useRef(0);
  const secondsAt = useStepClock();
  const gestureSecondsAt = useReactionClock(gesture, REACTION_TIMES.gesture);

  useFrame(({ clock }, delta) => {
    const seconds = secondsAt(clock.elapsedTime);
    const pose = poseOf(part, seconds);

    groupRef.current?.position.set(pose.x, pose.y, pose.z);

    const isAtRest = pose.lean === 0 && pose.stride === 0;

    restRef.current = MathUtils.damp(restRef.current, isAtRest ? 1 : 0, 6, delta);

    const sway = Math.sin(clock.elapsedTime * 1.5) * Math.sin(part.home[0]) * 0.04;
    const breath = Math.sin(clock.elapsedTime * 3 + part.home[0]) * 0.025;
    const squash = pose.squash + breath * restRef.current;

    groupRef.current?.rotation.set(pose.lean, 0, pose.roll + sway * restRef.current);

    const gestureSeconds = gestureSecondsAt(clock.elapsedTime);
    const move = moveOf(gesture?.gesture ?? null, gestureSeconds);

    bodyRef.current?.position.set(move.x, move.y, 0);

    bodyRef.current?.rotation.set(move.lean, move.turn, move.roll);

    const width = move.size / Math.sqrt(squash);

    bodyRef.current?.scale.set(width, move.size * move.squash * squash, width);

    const hands =
      gesture === null
        ? handsOf(pose, { seconds, isHolding: part.isHolding })
        : gestureHandsOf(gesture.gesture, gestureSeconds);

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
    <>
      <Footing part={part} opacity={opacity} />
      <group ref={groupRef} position={[part.home[0], 100, part.home[1]]}>
        <group ref={bodyRef}>
          <mesh castShadow geometry={bodyOf(paint, hat)}>
            <meshLambertMaterial
              vertexColors
              transparent
              opacity={opacity}
              onBeforeCompile={addRim}
            />
          </mesh>
          <group position-y={HEAD.y} rotation-x={HEAD.tilt} scale={HEAD.scale}>
            <Face face={face} opacity={opacity} />
          </group>
          <group ref={handsRef}>
            {['left', 'right'].map(side => (
              <mesh key={side} position-y={0.85}>
                <sphereGeometry args={[0.23, 12, 10]} />
                <meshLambertMaterial
                  color={paint}
                  transparent
                  opacity={opacity}
                  onBeforeCompile={addRim}
                />
              </mesh>
            ))}
          </group>
          {gesture?.gesture === 'cry' && <Tears secondsAt={gestureSecondsAt} />}
        </group>
        <Label text={name} width={NAME_WIDTH} height={2.95 + lift} />
        {children}
      </group>
    </>
  );
}
