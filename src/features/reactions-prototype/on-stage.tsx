// PROTOTYPE, throwaway. What the reactions add to the 3D scene.
import { useFrame } from '@react-three/fiber';
import { useCallback, useRef, useState, useSyncExternalStore } from 'react';
import { MathUtils, Vector3, type Group } from 'three';

import { Billboard } from '@/features/stage/components/billboard';
import { fontOf } from '@/features/stage/lib/texture';
import { INK } from '@/lib/paint';

import {
  allFlights,
  bodies,
  effectsOf,
  FLIGHT_SECONDS,
  nowSeconds,
  subscribe,
  type Ammo,
  type Effects,
  type Flight,
  type Hit,
} from './store';

export const useEffectsOf = (name: string) =>
  useSyncExternalStore(
    subscribe,
    () => effectsOf(name),
    () => effectsOf(name),
  );

const HEART = 'M50 88C10 58 6 34 18 20C30 8 44 14 50 28C56 14 70 8 82 20C94 34 90 58 50 88Z';

const HEART_SIZE = { width: 128, height: 128 };

const drawHeart = (context: CanvasRenderingContext2D) => {
  context.scale(1.28, 1.28);

  const path = new Path2D(HEART);

  context.lineWidth = 9;
  context.strokeStyle = INK;
  context.stroke(path);
  context.fillStyle = '#ff5d8f';
  context.fill(path);
};

const SPLAT_SIZE = { width: 256, height: 256 };

const SPLATS = { tomato: '#e6332a', pie: '#fff6e5', heart: '#ff5d8f' };

const splatPath = (seed: number) => {
  const path = new Path2D();

  path.arc(128, 128, 62, 0, 2 * Math.PI);

  for (let index = 0; index < 9; index += 1) {
    const angle = (index / 9) * 2 * Math.PI + seed;
    const far = 62 + ((index * 37 + seed * 13) % 38);
    const radius = 13 + ((index * 23 + seed * 7) % 14);
    const [x, y] = [128 + Math.cos(angle) * far, 128 + Math.sin(angle) * far];

    path.moveTo(x + radius, y);
    path.arc(x, y, radius, 0, 2 * Math.PI);
  }

  return path;
};

const drawSplat = (context: CanvasRenderingContext2D, ammo: Ammo, seed: number) => {
  const path = splatPath(seed);

  context.lineWidth = 14;
  context.strokeStyle = INK;
  context.stroke(path);
  context.fillStyle = SPLATS[ammo];
  context.fill(path);
};

function Splat({ hit: { id, ammo, at } }: { hit: Hit }) {
  const groupRef = useRef<Group>(null);

  const draw = useCallback(
    (context: CanvasRenderingContext2D) => {
      drawSplat(context, ammo, id);
    },
    [ammo, id],
  );

  useFrame(() => {
    const seconds = nowSeconds() - at;
    const pop = Math.min(1, seconds / 0.1) + Math.exp(-seconds * 9) * 0.6;

    groupRef.current?.scale.setScalar(pop * (seconds > 6 ? Math.max(0.01, 7 - seconds) : 1));

    groupRef.current?.position.setY(1.7 + ((id * 7) % 5) * 0.08 - Math.max(0, seconds - 1) * 0.07);
  });

  return (
    <group ref={groupRef} position={[(((id * 3) % 5) - 2) * 0.12, 1.7, 0.6]} scale={0.01}>
      <Billboard size={SPLAT_SIZE} width={ammo === 'pie' ? 1.7 : 1.35} draw={draw} />
    </group>
  );
}

function RisingHearts({ hit: { at } }: { hit: Hit }) {
  const groupRef = useRef<Group>(null);

  useFrame(() => {
    const seconds = nowSeconds() - at;

    for (const [index, heart] of (groupRef.current?.children ?? []).entries()) {
      const age = Math.max(0, seconds - index * 0.12);

      heart.position.set(
        (index - 1) * 0.7 + Math.sin(age * 6 + index) * 0.15,
        2.4 + age * 2.4,
        0.6,
      );

      heart.scale.setScalar(Math.max(0.01, Math.min(1, age * 6, (1.4 - age) * 3)));
    }
  });

  return (
    <group ref={groupRef}>
      {[0, 1, 2].map(index => (
        <group key={index} scale={0.01}>
          <Billboard size={HEART_SIZE} width={0.9} draw={drawHeart} />
        </group>
      ))}
    </group>
  );
}

const BUBBLE_SIZE = { width: 1360, height: 250 };
const MAX_TEXT = 660;

/** `shift`: how far the bubble goes to a side of its tail, which stays over who speaks. */
const drawBubble = (context: CanvasRenderingContext2D, text: string, shift: number) => {
  context.font = fontOf(900, 92);

  const width = Math.min(MAX_TEXT, context.measureText(text).width) + 100;
  const left = (BUBBLE_SIZE.width - width) / 2 + shift * Math.max(0, width / 2 - 100);
  const middle = BUBBLE_SIZE.width / 2;

  context.beginPath();
  context.roundRect(left, 12, width, 170, 60);
  context.moveTo(middle - 34, 180);
  context.lineTo(middle, 236);
  context.lineTo(middle + 34, 180);
  context.lineWidth = 22;
  context.lineJoin = 'round';
  context.strokeStyle = INK;
  context.stroke();
  context.fillStyle = '#ffffff';
  context.fill();
  context.fillStyle = INK;
  context.fillText(text, left + width / 2, 102, MAX_TEXT);
};

function Bubble({
  name,
  said: { id, text, at, level },
  height,
}: {
  name: string;
  said: NonNullable<Effects['said']>;
  height: number;
}) {
  const groupRef = useRef<Group>(null);
  // Towards the middle, so that it stays on the screen
  const [shift] = useState(() => MathUtils.clamp((bodies.get(name)?.position.x ?? 0) / -6, -1, 1));

  const draw = useCallback(
    (context: CanvasRenderingContext2D) => {
      drawBubble(context, text, shift);
    },
    [text, shift],
  );

  useFrame(() => {
    const seconds = nowSeconds() - at;
    const progress = Math.min(1, seconds / 0.25);
    const pop = progress + Math.sin(progress * Math.PI) * 0.35;

    groupRef.current?.scale.setScalar(Math.max(0.01, Math.min(pop, (2.8 - seconds) * 6)));
  });

  return (
    <group
      ref={groupRef}
      position-y={height + level * (height > 4 ? 1.15 : 2.4)}
      renderOrder={10 + id}
      scale={0.01}
    >
      <group position-y={0.75} renderOrder={10 + id}>
        <Billboard size={BUBBLE_SIZE} width={8.95} draw={draw} />
      </group>
    </group>
  );
}

const TEARS = [0, 1, 2, 3, 4, 5, 6, 7];

function Tears({ at }: { at: number }) {
  const groupRef = useRef<Group>(null);

  useFrame(() => {
    const seconds = nowSeconds() - at;

    for (const [index, tear] of (groupRef.current?.children ?? []).entries()) {
      const age = (seconds + index * 0.1) % 0.8;
      const side = index % 2 === 0 ? -1 : 1;

      tear.position.set(
        side * (0.3 + age * 1.5),
        1.9 + age * 2.2 - age * age * 5.5,
        0.6 + age * 0.4,
      );

      tear.scale.setScalar(seconds < 0.25 || seconds > 2.2 ? 0.01 : 1);
    }
  });

  return (
    <group ref={groupRef}>
      {TEARS.map(index => (
        <mesh key={index} scale={0.01}>
          <sphereGeometry args={[0.13, 10, 8]} />
          <meshLambertMaterial color="#35b8ff" />
        </mesh>
      ))}
    </group>
  );
}

/** What sticks to a character, or floats above it. */
export function Reactions({ name, height }: { name: string; height: number }) {
  const { gesture, said, hits } = useEffectsOf(name);

  return (
    <>
      {hits.map(hit =>
        hit.ammo === 'heart' ? (
          <RisingHearts key={hit.id} hit={hit} />
        ) : (
          <Splat key={hit.id} hit={hit} />
        ),
      )}
      {gesture?.gesture === 'cry' && <Tears key={gesture.at} at={gesture.at} />}
      {said !== null && <Bubble key={said.id} name={name} said={said} height={height} />}
    </>
  );
}

const HAND = new Vector3(0.75, 2.5, -0.5);
const from = new Vector3();
const to = new Vector3();

function Flying({ flight }: { flight: Flight }) {
  const groupRef = useRef<Group>(null);

  useFrame(() => {
    const progress = MathUtils.clamp((nowSeconds() - flight.at) / FLIGHT_SECONDS, 0, 1);
    const [thrower, target] = [bodies.get(flight.from), bodies.get(flight.to)];

    if (thrower === undefined || target === undefined || groupRef.current === null) {
      return;
    }

    from.copy(thrower.position).add(HAND);

    to.copy(target.position).setY(target.position.y + 1.7);

    groupRef.current.position.lerpVectors(from, to, progress);

    groupRef.current.position.y += Math.sin(progress * Math.PI) * 3.5;

    groupRef.current.rotation.set(progress * 11, progress * 4, 0);

    groupRef.current.scale.setScalar(0.6 + Math.min(1, progress * 5) * 0.4);
  });

  return (
    <group ref={groupRef} position-y={100}>
      {flight.ammo === 'tomato' && (
        <>
          <mesh castShadow scale-y={0.85}>
            <sphereGeometry args={[0.6, 18, 14]} />
            <meshLambertMaterial color="#e6332a" />
          </mesh>
          <mesh position-y={0.52}>
            <coneGeometry args={[0.32, 0.22, 5]} />
            <meshLambertMaterial color="#1fa84a" />
          </mesh>
        </>
      )}
      {flight.ammo === 'pie' && (
        <>
          <mesh castShadow>
            <cylinderGeometry args={[0.8, 0.6, 0.3, 20]} />
            <meshLambertMaterial color="#e0a65f" />
          </mesh>
          <mesh position-y={0.2} scale-y={0.5}>
            <sphereGeometry args={[0.7, 18, 12]} />
            <meshLambertMaterial color="#fff6e5" />
          </mesh>
        </>
      )}
      {flight.ammo === 'heart' && <Billboard size={HEART_SIZE} width={1.3} draw={drawHeart} />}
    </group>
  );
}

/** Everything in the air. */
export function Flights() {
  const flights = useSyncExternalStore(subscribe, allFlights, allFlights);

  return flights.map(flight => <Flying key={flight.id} flight={flight} />);
}
