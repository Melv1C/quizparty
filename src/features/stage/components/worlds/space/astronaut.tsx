import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import type { Group } from 'three';

import { Still } from '@/features/stage/components/still';
import { roundedBox } from '@/features/stage/lib/geometry';
import { INK } from '@/lib/paint';

const SUIT = '#f6f4ff';
const PACK = '#c4c0de';
const SHINE = '#8fd0ff';
const DRIFT = { seconds: 9, height: 0.8 };

/** A toy astronaut who waves, and drifts in space. */
export function Astronaut({
  position: [x, y, z],
  size,
  turn,
  colour,
}: {
  position: [x: number, y: number, z: number];
  size: number;
  turn: number;
  /** The colour of the marks on the suit */
  colour: string;
}) {
  const bodyRef = useRef<Group>(null);

  useFrame(({ clock }) => {
    const drift = (clock.elapsedTime / DRIFT.seconds) * 2 * Math.PI + x;

    bodyRef.current?.position.set(x, y + Math.sin(drift) * DRIFT.height, z);

    bodyRef.current?.rotation.set(Math.sin(drift * 0.7) * 0.25, turn, Math.cos(drift) * 0.35);
  });

  return (
    <group ref={bodyRef} position={[x, y, z]} scale={size}>
      <Still>
        <mesh position-y={1.2} geometry={roundedBox([1.2, 1.2, 0.9], 0.35)}>
          <meshLambertMaterial color={SUIT} />
        </mesh>
        <mesh position={[0, 1.35, -0.6]} geometry={roundedBox([1, 1.2, 0.5], 0.15)}>
          <meshLambertMaterial color={PACK} />
        </mesh>
        <mesh position={[0, 1.2, 0.46]} geometry={roundedBox([0.6, 0.34, 0.12], 0.05)}>
          <meshLambertMaterial color={colour} />
        </mesh>
        <mesh position-y={2.25}>
          <sphereGeometry args={[0.72, 20, 14]} />
          <meshLambertMaterial color={SUIT} />
        </mesh>
        <mesh position={[0, 2.27, 0.45]} scale={[0.54, 0.43, 0.36]}>
          <sphereGeometry args={[1, 20, 14]} />
          <meshLambertMaterial color={INK} />
        </mesh>
        <mesh position={[-0.2, 2.44, 0.74]} rotation-z={0.5} scale={[0.16, 0.08, 0.06]}>
          <sphereGeometry args={[1, 10, 8]} />
          <meshLambertMaterial color={SHINE} />
        </mesh>
        {[-1, 1].map(side => (
          <group key={side}>
            <mesh position={[side * 0.32, 0.4, 0]}>
              <capsuleGeometry args={[0.26, 0.35, 4, 12]} />
              <meshLambertMaterial color={SUIT} />
            </mesh>
            <mesh position={[side * 0.32, 0.12, 0.1]} scale={[0.3, 0.16, 0.4]}>
              <sphereGeometry args={[1, 12, 8]} />
              <meshLambertMaterial color={colour} />
            </mesh>
            <group position={[side * 0.6, 1.55, 0]} rotation-z={side === 1 ? 2.5 : -0.5}>
              <mesh position-y={-0.4}>
                <capsuleGeometry args={[0.2, 0.5, 4, 12]} />
                <meshLambertMaterial color={SUIT} />
              </mesh>
              <mesh position-y={-0.8}>
                <sphereGeometry args={[0.24, 12, 8]} />
                <meshLambertMaterial color={colour} />
              </mesh>
            </group>
          </group>
        ))}
      </Still>
    </group>
  );
}
