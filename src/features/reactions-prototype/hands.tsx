// PROTOTYPE, throwaway. Two round hands without arms: each frame, they glide to where they should be.
import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import { MathUtils, type Mesh } from 'three';

import type { Part } from '@/features/stage/lib/motion';

import { effectsOf, nowSeconds } from './store';

type Hand = [x: number, y: number, z: number];

const THROW_SECONDS = 0.55;
const HIT_SECONDS = 0.6;

const both = (x: number, y: number, z: number): [left: Hand, right: Hand] => [
  [-x, y, z],
  [x, y, z],
];

const REST = both(0.64, 0.85, 0.15);

const playing = (part: Part, seconds: number): [left: Hand, right: Hand] => {
  const hasFallen = part.step === 'reveal' && part.outcome === 'falls';

  if (part.isHolding === true && !hasFallen) {
    return both(0.75, 3.35, 0.3);
  }

  if (part.step === 'run' && seconds < 2.4) {
    const swing = Math.sin((seconds / 2.4) * Math.PI * 9) * 0.55;

    return [
      [-0.64, 1, swing],
      [0.64, 1, -swing],
    ];
  }

  if (hasFallen) {
    // They flail as they fall, then paddle in the ball pit
    const speed = seconds < 1.7 ? 24 : 5;
    const wave = Math.sin(seconds * speed) * 0.35;

    return seconds < 1.7
      ? [
          [-0.75, 1.9 + wave, 0.1],
          [0.75, 1.9 - wave, 0.1],
        ]
      : [
          [-0.8, 1.15 + wave * 0.4, 0.35],
          [0.8, 1.15 - wave * 0.4, 0.35],
        ];
  }

  if ((part.step === 'reveal' || part.step === 'podium') && part.outcome === 'wins') {
    return both(0.72, 2.15 + Math.sin(seconds * 12) * 0.15, 0.1);
  }

  const breath = Math.sin(seconds * 2.5) * 0.04;

  return both(REST[1][0], REST[1][1] + breath, REST[1][2]);
};

const handsAt = (name: string, part: Part, seconds: number): [left: Hand, right: Hand] => {
  const { gesture, threwAt, hits } = effectsOf(name);
  const now = nowSeconds();
  const thrown = threwAt === null ? THROW_SECONDS : now - threwAt;
  const hit = hits.at(-1);

  if (thrown < THROW_SECONDS) {
    // Wind up behind the head, then forward
    const [left] = playing(part, seconds);

    return [left, thrown < 0.22 ? [0.75, 2.25, -0.6] : [0.45, 1.5, 1.1]];
  }

  if (hit !== undefined && now - hit.at < HIT_SECONDS) {
    return hit.ammo === 'heart' ? both(0.16, 1.15, 0.62) : both(0.95, 1.75, 0.2);
  }

  if (gesture === null) {
    return playing(part, seconds);
  }

  const time = now - gesture.at;

  if (gesture.gesture === 'clap') {
    return both(0.14 + Math.abs(Math.sin(time * 13)) * 0.36, 1.35, 0.75);
  }

  if (gesture.gesture === 'dance') {
    const wave = Math.sin(time * 10) * 0.7;

    return [
      [-0.72, 1.55 + wave, 0.2],
      [0.72, 1.55 - wave, 0.2],
    ];
  }

  if (gesture.gesture === 'cry') {
    return both(0.24, 1.72 + Math.sin(time * 14) * 0.06, 0.66);
  }

  if (gesture.gesture === 'wave') {
    return [REST[0], [0.85 + Math.sin(time * 14) * 0.3, 2.45, 0.2]];
  }

  if (gesture.gesture === 'laugh') {
    const shake = Math.sin(time * 26) * 0.06;

    return both(0.24, 0.85 + shake, 0.52);
  }

  if (gesture.gesture === 'tease') {
    // It turns its back to us: a slap on each side
    const slap = Math.sin(time * 12);

    return [
      [-0.38, 0.6, -0.42 - Math.max(0, slap) * 0.45],
      [0.38, 0.6, -0.42 - Math.max(0, -slap) * 0.45],
    ];
  }

  const shake = Math.sin(time * 22) * 0.25;

  return [
    [-0.62, 2.1 + shake, 0.35],
    [0.62, 2.1 - shake, 0.35],
  ];
};

export function Hands({
  name,
  part,
  paint,
  opacity,
  secondsAt,
}: {
  name: string;
  part: Part;
  paint: string;
  opacity: number;
  secondsAt: (elapsed: number) => number;
}) {
  const leftRef = useRef<Mesh>(null);
  const rightRef = useRef<Mesh>(null);

  useFrame(({ clock }, delta) => {
    const pull = MathUtils.damp(0, 1, 22, Math.min(delta, 0.1));
    const hands = handsAt(name, part, secondsAt(clock.elapsedTime));

    for (const [index, ref] of [leftRef, rightRef].entries()) {
      const [x, y, z] = hands[index] ?? REST[0];
      const at = ref.current?.position;

      at?.set(at.x + (x - at.x) * pull, at.y + (y - at.y) * pull, at.z + (z - at.z) * pull);
    }
  });

  return [leftRef, rightRef].map((ref, index) => (
    <mesh key={index === 0 ? 'left' : 'right'} ref={ref} castShadow position={REST[index]}>
      <sphereGeometry args={[0.23, 12, 10]} />
      <meshLambertMaterial color={paint} transparent opacity={opacity} />
    </mesh>
  ));
}
