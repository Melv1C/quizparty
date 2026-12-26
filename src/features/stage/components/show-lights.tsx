import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import {
  AdditiveBlending,
  Color,
  MathUtils,
  type DirectionalLight,
  type Group,
  type HemisphereLight,
  type SpotLight,
} from 'three';

import type { Ambience } from '@/features/stage/lib/ambience';
import type { Scene } from '@/features/stage/lib/camera';
import { PLATFORM } from '@/features/stage/lib/layout';
import { WINNER_DELAY } from '@/features/stage/lib/podium';
import { useStepClock } from '@/features/stage/lib/use-step-clock';

const HEIGHT = 20;
const WARM = '#fff1d0';
const RADIUS = 3.6;
const SPEED = 4;

const BRIGHT = { room: 1.7, sun: 2 };
const DIM = { room: 0.75, sun: 0.9 };

const colour = new Color();

/** The light of the world: it dims for the suspense while a spotlight searches, until the last wrong answer has fallen. */
export function ShowLights({
  scene: { step, focusX },
  light,
  hasShadows,
}: {
  scene: Scene;
  light: Ambience['light'];
  hasShadows: boolean;
}) {
  const roomRef = useRef<HemisphereLight>(null);
  const sunRef = useRef<DirectionalLight>(null);
  const spotRef = useRef<SpotLight>(null);
  const beamRef = useRef<Group>(null);
  const isSuspense = step === 'run' || step === 'fall';
  const secondsAt = useStepClock(isSuspense ? 'run' : step);

  useFrame(({ clock }, delta) => {
    const seconds = secondsAt(clock.elapsedTime);

    if (!roomRef.current || !sunRef.current || !spotRef.current || !beamRef.current) {
      return;
    }

    const isSearching = isSuspense || (step === 'podium' && seconds < WINNER_DELAY);
    const isFound = (step === 'reveal' || step === 'podium') && !isSearching && focusX !== null;
    const { room, sun } = isSearching ? DIM : BRIGHT;
    const x = isSearching ? Math.sin(seconds * 2.4) * 10 : (focusX ?? 0);
    const shine = isSearching || isFound ? 1 : 0;

    const follow = (from: number, to: number) => MathUtils.damp(from, to, SPEED, delta);

    roomRef.current.intensity = follow(roomRef.current.intensity, room);

    roomRef.current.color.lerp(
      colour.set(isSearching ? light.suspense : light.sky),
      MathUtils.damp(0, 1, SPEED, delta),
    );

    sunRef.current.intensity = follow(sunRef.current.intensity, sun);

    spotRef.current.intensity = follow(spotRef.current.intensity, shine * 1.3);

    beamRef.current.position.x = follow(beamRef.current.position.x, x);

    beamRef.current.scale.setScalar(Math.max(0.001, follow(beamRef.current.scale.x, shine)));

    spotRef.current.position.x = beamRef.current.position.x;

    spotRef.current.target.position.set(beamRef.current.position.x, 0, PLATFORM.z);

    spotRef.current.target.updateMatrixWorld();
  });

  return (
    <>
      <hemisphereLight ref={roomRef} args={[light.sky, light.ground, BRIGHT.room]} />
      <directionalLight
        ref={sunRef}
        castShadow={hasShadows}
        position={[7, 18, 9]}
        color={WARM}
        intensity={BRIGHT.sun}
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0004}
        shadow-normalBias={0.04}
      >
        <orthographicCamera attach="shadow-camera" args={[-18, 18, 18, -18]} />
      </directionalLight>
      <spotLight
        ref={spotRef}
        position={[0, HEIGHT, PLATFORM.z + 1]}
        angle={Math.atan(RADIUS / HEIGHT)}
        penumbra={0.4}
        decay={0}
        intensity={0}
      />
      <group ref={beamRef} position-z={PLATFORM.z} scale={0.001}>
        <mesh position-y={HEIGHT / 2}>
          <cylinderGeometry args={[0.6, RADIUS, HEIGHT, 32, 1, true]} />
          <meshBasicMaterial
            color={WARM}
            transparent
            opacity={0.1}
            blending={AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      </group>
    </>
  );
}
