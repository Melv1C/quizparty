import { RUN_TIME } from '@/features/game/lib/round-view';

import { GAIN_DELAY } from './gain';

const GRAVITY = 30;
const DROP_HEIGHT = 9;
const HANG_SECONDS = 0.35;
const SLIDE_SECONDS = 0.8;
const RUN_SECONDS = RUN_TIME / 1000;

type Point = [x: number, z: number];

/** Where a character plays this round, and what happens to it. */
export interface Part {
  step: 'lobby' | 'question' | 'run' | 'reveal' | 'podium';
  home: Point;
  /** The height of the ground at home */
  ground?: number;
  /** The seconds before it drops from the sky */
  delay?: number;
  target: Point;
  /** Where the run ended, when the reveal moves the target */
  runEnd?: Point;
  outcome: 'wins' | 'stays' | 'falls';
  /** Where they come back up after a fall, when it is not the target */
  afloat?: Point;
  /** The height of their feet when they float at the bottom of the world */
  surface: number;
  /** Whether their hands hold a sign over their head */
  isHolding?: boolean;
}

/** How far something has fallen after `seconds`, once it has hung in the air for a moment. */
export const fallOf = (seconds: number, hang = 0) =>
  (GRAVITY * Math.max(0, seconds - hang) ** 2) / 2;

/** The shaking of a platform after everyone has arrived: it grows until the collapse. */
export const trembleOf = (seconds: number) => {
  const waited = Math.max(0, seconds - RUN_SECONDS);

  return Math.sin(waited * 55) * Math.min(0.09, waited * 0.05);
};

const easeOf = (progress: number) => progress * progress * (3 - 2 * progress);

const between = (from: Point, to: Point, progress: number) => {
  const eased = easeOf(progress);

  return { x: from[0] + (to[0] - from[0]) * eased, z: from[1] + (to[1] - from[1]) * eased };
};

const hopOf = (seconds: number) => Math.abs(Math.sin(seconds * 6)) * 0.9;

/** When those who fell come back up, in seconds after the reveal began. */
export const RISE_DELAY = 1.7;

const RISE_SECONDS = 0.45;
const RISE_DEPTH = 4;
const RISE_LEAP = 1.2;

const floatOf = (seconds: number, seed: number) => {
  const progress = Math.min(1, (seconds - RISE_DELAY) / RISE_SECONDS);

  return {
    height:
      Math.sin(progress * Math.PI) * RISE_LEAP -
      RISE_DEPTH * (1 - progress) +
      Math.sin(seconds * 2.2 + seed) * 0.18,
    lean: -0.12,
    roll: Math.sin(seconds * 1.7 + seed) * 0.12,
  };
};

const calmBy = (seconds: number) => 1 - 0.7 * Math.min(1, seconds / GAIN_DELAY);

/** The pose of a character, `seconds` after its step began. */
export function poseOf(
  {
    step,
    home,
    ground = 0,
    delay = 0,
    target,
    runEnd = target,
    outcome,
    afloat = target,
    surface,
  }: Part,
  seconds: number,
) {
  const standing = { x: target[0], y: 0, z: target[1], lean: 0, roll: 0, stride: 0 };

  if (step === 'lobby' || step === 'question' || step === 'podium') {
    const above = Math.max(0, DROP_HEIGHT - fallOf(seconds, delay));
    const hop = outcome === 'wins' && above === 0 ? hopOf(seconds) : 0;

    return { ...standing, x: home[0], z: home[1], y: ground + above + hop };
  }

  if (step === 'run') {
    const progress = Math.min(1, seconds / RUN_SECONDS);
    const stride = progress < 1 ? Math.sin(progress * Math.PI * 9) : 0;

    return {
      ...between(home, target, progress),
      y: Math.abs(stride) * 0.6,
      lean: progress < 1 ? -0.3 : 0,
      roll: stride * 0.15,
      stride,
    };
  }

  if (outcome !== 'falls') {
    return {
      ...standing,
      ...between(runEnd, target, Math.min(1, seconds / SLIDE_SECONDS)),
      y: outcome === 'wins' ? hopOf(seconds) * calmBy(seconds) : 0,
    };
  }

  if (seconds >= RISE_DELAY) {
    const [x, z] = afloat;
    const { height, lean, roll } = floatOf(seconds, x);

    return { ...standing, x, y: surface + height, z, lean, roll };
  }

  return {
    ...standing,
    y: -fallOf(seconds, HANG_SECONDS),
    lean: Math.max(0, seconds - HANG_SECONDS) * 3,
    roll: Math.sin(seconds * 25) * 0.25,
  };
}
