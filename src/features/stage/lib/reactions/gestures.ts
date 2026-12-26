import { REACTION_TIMES, type Gesture } from '@/features/game/lib/reactions';
import { onSides, type Hands } from '@/features/stage/lib/hands';

const SECONDS = REACTION_TIMES.gesture / 1000;
const EDGE_SECONDS = 0.25;

interface Move {
  x: number;
  y: number;
  lean: number;
  turn: number;
  roll: number;
  size: number;
  squash: number;
}

const STILL: Move = { x: 0, y: 0, lean: 0, turn: 0, roll: 0, size: 1, squash: 1 };

const SPIN = { start: 1.2, seconds: 0.8 };

const spinAt = (seconds: number) => {
  const progress = Math.max(0, Math.min(1, (seconds - SPIN.start) / SPIN.seconds));

  return progress * 2 * Math.PI;
};

const REST_HAND = [-0.64, 0.85, 0] satisfies Hands[0];

const GESTURES: Record<
  Gesture,
  { moveAt: (seconds: number, on: number) => Partial<Move>; handsAt: (seconds: number) => Hands }
> = {
  dance: {
    moveAt: (seconds, on) => ({
      x: Math.sin(seconds * 5) * 0.4 * on,
      y: Math.abs(Math.sin(seconds * 10)) * 0.55 * on,
      roll: Math.sin(seconds * 10) * 0.35 * on,
      turn: spinAt(seconds),
    }),
    handsAt: seconds => {
      const wave = Math.sin(seconds * 10) * 0.75;

      return onSides(0.75, [1.6 + wave, 0.2], [1.6 - wave, 0.2]);
    },
  },
  laugh: {
    moveAt: (seconds, on) => ({
      y: 0.45 * on,
      lean: -1.35 * on,
      roll: Math.sin(seconds * 22) * 0.16 * on,
      squash: 1 + Math.sin(seconds * 30) * 0.05 * on,
    }),
    handsAt: seconds => onSides(0.26, [0.85 + Math.sin(seconds * 26) * 0.08, 0.55]),
  },
  clap: {
    moveAt: (seconds, on) => ({
      y: Math.abs(Math.sin(seconds * 6.5)) * 0.2 * on,
      lean: 0.1 * on,
    }),
    handsAt: seconds => onSides(0.14 + Math.abs(Math.sin(seconds * 9)) * 0.6, [1.3, 0.8]),
  },
  rage: {
    moveAt: (seconds, on) => ({
      x: Math.sin(seconds * 60) * 0.09 * on,
      y: Math.abs(Math.sin(seconds * 16)) * 0.3 * on,
      size: 1 + 0.35 * on,
    }),
    handsAt: seconds => {
      const shake = Math.sin(seconds * 22) * 0.35;

      return onSides(0.68, [2.1 + shake, 0.35], [2.1 - shake, 0.35]);
    },
  },
  cry: {
    moveAt: (seconds, on) => ({
      y: Math.sin(seconds * 24) * 0.03 * on,
      lean: 0.22 * on,
      squash: 1 - (0.08 + Math.abs(Math.sin(seconds * 6)) * 0.08) * on,
    }),
    handsAt: seconds => onSides(0.42, [1.5 + Math.sin(seconds * 14) * 0.08, 0.66]),
  },
  wave: {
    moveAt: (seconds, on) => ({
      y: Math.abs(Math.sin(seconds * 5)) * 0.25 * on,
      roll: (-0.12 + Math.sin(seconds * 10) * 0.06) * on,
    }),
    handsAt: seconds => [REST_HAND, [0.9 + Math.sin(seconds * 12) * 0.45, 2.5, 0.2]],
  },
};

/** What a gesture adds to the pose of its character, `seconds` after it began: nothing at both ends. */
export function moveOf(gesture: Gesture | null, seconds: number) {
  if (gesture === null) {
    return STILL;
  }

  const on = Math.max(0, Math.min(1, seconds / EDGE_SECONDS, (SECONDS - seconds) / EDGE_SECONDS));

  return { ...STILL, ...GESTURES[gesture].moveAt(seconds, on) } satisfies Move;
}

/** Where the hands go during a gesture, around the feet of its character. */
export const gestureHandsOf = (gesture: Gesture, seconds: number) =>
  GESTURES[gesture].handsAt(seconds);
