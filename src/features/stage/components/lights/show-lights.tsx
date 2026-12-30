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

import type { RoundView } from '@/features/game/lib/round-view';
import { podiumDropAt } from '@/features/game/lib/steps/drops';
import { isSuspense, type Step } from '@/features/game/lib/steps/steps';
import { PLATFORM } from '@/features/stage/lib/platforms';
import { beamOf } from '@/features/stage/lib/render/soft';
import type { SetPlan } from '@/features/stage/lib/sets/set';
import { useClock } from '@/features/stage/lib/use-clock';
import { AmbienceContext, SuspenseContext } from '@/features/stage/lib/worlds/ambience';

const HEIGHT = 20;
const WARM = '#fff1d0';
const RADIUS = 3.6;
const SPEED = 4;

const BRIGHT = { room: 1.7, sun: 2, sky: 1 };
const DIM = { room: 0.75, sun: 0.9, sky: 0.35 };
const BEAM = beamOf(0.6, RADIUS, HEIGHT);

const colour = new Color();

const beamAt = (
  { step, isWaiting, focus }: { step: Step | 'lobby'; isWaiting: boolean; focus: SetPlan['focus'] },
  seconds: number,
) => {
  if (isWaiting || (step === 'podium' && seconds < podiumDropAt(1))) {
    return { isSearching: true, x: Math.sin(seconds * 2.4) * 10, z: PLATFORM.z, shine: 1 };
  }

  const isFound = (step === 'reveal' || step === 'podium') && focus !== null;

  return { isSearching: false, x: 0, z: PLATFORM.z, ...focus, shine: isFound ? 1 : 0 };
};

export function ShowLights({
  round,
  focus,
  hasShadows,
}: {
  round: RoundView | null;
  focus: SetPlan['focus'];
  hasShadows: boolean;
}) {
  const roomRef = useRef<HemisphereLight>(null);
  const sunRef = useRef<DirectionalLight>(null);
  const spotRef = useRef<SpotLight>(null);
  const beamRef = useRef<Group>(null);
  const suspenseRef = use(SuspenseContext);
  const { background, light } = use(AmbienceContext);
  const step = round?.step ?? 'lobby';
  const isWaiting = round !== null && isSuspense(round);
  const secondsAt = useClock(isWaiting ? 'suspense' : step);

  useFrame(({ clock, scene: world }, delta) => {
    const seconds = secondsAt(clock.elapsedTime);

    if (!roomRef.current || !sunRef.current || !spotRef.current || !beamRef.current) {
      return;
    }

    const { isSearching, x, z, shine } = beamAt({ step, isWaiting, focus }, seconds);
    const { room, sun, sky } = isSearching ? DIM : BRIGHT;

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
