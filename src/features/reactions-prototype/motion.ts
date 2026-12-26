// PROTOTYPE, throwaway. How a character moves when it reacts, on top of its pose in the game.
import { GESTURE_SECONDS, nowSeconds, type Effects } from './store';

const STILL = { x: 0, y: 0, lean: 0, turn: 0, roll: 0, scale: 1, squash: 1 };

/** Goes up to 1, stays there, then comes back to 0. */
const envelope = (seconds: number, edge = 0.25) =>
  Math.max(0, Math.min(1, seconds / edge, (GESTURE_SECONDS - seconds) / edge));

const gesturePose = ({ gesture }: Effects) => {
  if (gesture === null) {
    return STILL;
  }

  const seconds = nowSeconds() - gesture.at;
  const on = envelope(seconds);

  if (gesture.gesture === 'dance') {
    return {
      ...STILL,
      x: Math.sin(seconds * 5) * 0.4 * on,
      y: Math.abs(Math.sin(seconds * 10)) * 0.55 * on,
      roll: Math.sin(seconds * 10) * 0.35 * on,
      turn: seconds > 1.2 && seconds < 2 ? ((seconds - 1.2) / 0.8) * 2 * Math.PI : 0,
    };
  }

  if (gesture.gesture === 'clap') {
    return { ...STILL, y: Math.abs(Math.sin(seconds * 6.5)) * 0.2 * on, lean: 0.1 * on };
  }

  if (gesture.gesture === 'cry') {
    return {
      ...STILL,
      y: Math.sin(seconds * 24) * 0.03 * on,
      lean: 0.22 * on,
      squash: 1 - (0.08 + Math.abs(Math.sin(seconds * 6)) * 0.08) * on,
    };
  }

  if (gesture.gesture === 'wave') {
    return {
      ...STILL,
      y: Math.abs(Math.sin(seconds * 5)) * 0.25 * on,
      roll: (-0.12 + Math.sin(seconds * 10) * 0.06) * on,
    };
  }

  if (gesture.gesture === 'laugh') {
    return {
      ...STILL,
      y: 0.45 * on,
      lean: -1.35 * on,
      roll: Math.sin(seconds * 22) * 0.16 * on,
      squash: 1 + Math.sin(seconds * 30) * 0.05 * on,
    };
  }

  if (gesture.gesture === 'tease') {
    return {
      ...STILL,
      x: Math.sin(seconds * 12) * 0.22 * on,
      turn: Math.PI * on,
      lean: -0.5 * on,
      roll: Math.sin(seconds * 12) * 0.3 * on,
    };
  }

  return {
    ...STILL,
    x: Math.sin(seconds * 60) * 0.09 * on,
    y: Math.abs(Math.sin(seconds * 16)) * 0.3 * on,
    scale: 1 + 0.35 * on,
  };
};

const HIT_SECONDS = 0.6;

/** The pose of a reaction, with the shock of what just hit the character. */
export const reactionPose = (effects: Effects) => {
  const pose = gesturePose(effects);
  const hit = effects.hits.at(-1);
  const seconds = hit === undefined ? HIT_SECONDS : nowSeconds() - hit.at;

  if (hit === undefined || seconds >= HIT_SECONDS) {
    return pose;
  }

  const shock = Math.exp(-seconds * 6) * Math.cos(seconds * 22);

  return hit.ammo === 'heart'
    ? { ...pose, y: pose.y + Math.sin((seconds / HIT_SECONDS) * Math.PI) * 0.8 }
    : { ...pose, lean: pose.lean - 0.8 * shock, squash: pose.squash - 0.35 * shock };
};

const SURFACE = -4.3;
const RISE_AT = 1.7;

/** Someone who fell comes back up in the ball pit, so that they can react too. */
export const resurface = <Pose extends { y: number; lean: number; roll: number }>(
  pose: Pose,
  seconds: number,
  seed: number,
) => {
  if (seconds < RISE_AT) {
    return pose;
  }

  const risen = Math.min(1, (seconds - RISE_AT) / 0.45);
  const pop = Math.sin(risen * Math.PI) * 1.2;

  return {
    ...pose,
    y: SURFACE - 4 * (1 - risen) + pop + Math.sin(seconds * 2.2 + seed) * 0.18,
    lean: -0.12,
    roll: Math.sin(seconds * 1.7 + seed) * 0.12,
  };
};
