import { useFrame } from '@react-three/fiber';
import { use, useRef } from 'react';
import {
  AdditiveBlending,
  Color,
  MathUtils,
  type DirectionalLight,
  type Group,
  type HemisphereLight,
  type SpotLight,
} from 'three';

import { SuspenseContext, type Ambience } from '@/features/stage/lib/ambience';
import type { Scene } from '@/features/stage/lib/camera';
import { PLATFORM } from '@/features/stage/lib/layout';
import { WINNER_DELAY } from '@/features/stage/lib/podium';
import { beamOf } from '@/features/stage/lib/render/soft';
import { useStepClock } from '@/features/stage/lib/use-step-clock';

const HEIGHT = 20;
const WARM = '#fff1d0';
const RADIUS = 3.6;
const SPEED = 4;

const BRIGHT = { room: 1.7, sun: 2, sky: 1 };
const DIM = { room: 0.75, sun: 0.9, sky: 0.35 };
const BEAM = beamOf(0.6, RADIUS, HEIGHT);

const colour = new Color();

/** The light of the world: it dims for the suspense while a spotlight searches, until the last wrong answer has fallen. */
export function ShowLights({
  scene: { step, focusX, focusZ = PLATFORM.z },
  ambience: { background, light },
  hasShadows,
}: {
  scene: Scene;
  ambience: Ambience;
  hasShadows: boolean;
}) {
  const roomRef = useRef<HemisphereLight>(null);
  const sunRef = useRef<DirectionalLight>(null);
  const spotRef = useRef<SpotLight>(null);
  const beamRef = useRef<Group>(null);
  const suspenseRef = use(SuspenseContext);
  const isSuspense = step === 'run' || step === 'fall';
  const secondsAt = useStepClock(isSuspense ? 'run' : step);

  useFrame(({ clock, scene: world }, delta) => {
    const seconds = secondsAt(clock.elapsedTime);

    if (!roomRef.current || !sunRef.current || !spotRef.current || !beamRef.current) {
      return;
    }

    const isSearching = isSuspense || (step === 'podium' && seconds < WINNER_DELAY);
    const isFound = (step === 'reveal' || step === 'podium') && !isSearching && focusX !== null;
    const { room, sun, sky } = isSearching ? DIM : BRIGHT;
    const x = isSearching ? Math.sin(seconds * 2.4) * 10 : (focusX ?? 0);
    const z = isSearching ? PLATFORM.z : focusZ;
    const shine = isSearching || isFound ? 1 : 0;

    const follow = (from: number, to: number) => MathUtils.damp(from, to, SPEED, delta);

    suspenseRef.current = follow(suspenseRef.current, isSearching ? 1 : 0);

    roomRef.current.intensity = follow(roomRef.current.intensity, room);

    roomRef.current.color.lerp(
      colour.set(isSearching ? light.suspense : light.sky),
      MathUtils.damp(0, 1, SPEED, delta),
    );

    sunRef.current.intensity = follow(sunRef.current.intensity, sun);

    if (world.background instanceof Color) {
      world.background.lerp(
        colour.set(background).multiplyScalar(sky),
        MathUtils.damp(0, 1, SPEED, delta),
      );
    }

    spotRef.current.intensity = follow(spotRef.current.intensity, shine * 1.3);

    beamRef.current.position.x = follow(beamRef.current.position.x, x);

    beamRef.current.position.z = follow(beamRef.current.position.z, z);

    beamRef.current.scale.setScalar(Math.max(0.001, follow(beamRef.current.scale.x, shine)));

    const { x: spotX, z: spotZ } = beamRef.current.position;

    spotRef.current.position.set(spotX, HEIGHT, spotZ + 1);

    spotRef.current.target.position.set(spotX, 0, spotZ);

    spotRef.current.target.updateMatrixWorld();
  });

  return (
    <>
      <color attach="background" args={[background]} />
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
        shadow-radius={2}
      >
        <orthographicCamera attach="shadow-camera" args={[-17, 18.5, 18, -14, 5, 40]} />
      </directionalLight>
      <spotLight
        ref={spotRef}
        angle={Math.atan(RADIUS / HEIGHT)}
        penumbra={0.4}
        decay={0}
        intensity={0}
      />
      <group ref={beamRef} position-z={PLATFORM.z} scale={0.001}>
        <mesh position-y={HEIGHT / 2} geometry={BEAM}>
          <meshBasicMaterial
            color={WARM}
            transparent
            vertexColors
            opacity={0.35}
            blending={AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      </group>
    </>
  );
}
