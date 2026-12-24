import { RUN_TIME } from '@/features/game/lib/round-view';

const GRAVITY = 30;
const DROP_HEIGHT = 9;
const HANG_SECONDS = 0.35;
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
  isSafe: boolean;
}

/** How far something has fallen after `seconds`, once it has hung in the air for a moment. */
export const fallOf = (seconds: number, hang = 0) =>
  (GRAVITY * Math.max(0, seconds - hang) ** 2) / 2;

/** The shaking of a platform after everyone has arrived: it grows until the collapse. */
export const trembleOf = (seconds: number) => {
  const waited = Math.max(0, seconds - RUN_SECONDS);

  return Math.sin(waited * 55) * Math.min(0.09, waited * 0.05);
};

const hopOf = (seconds: number) => Math.abs(Math.sin(seconds * 6)) * 0.9;

/** The pose of a character, `seconds` after its step began. */
export function poseOf(
  { step, home, ground = 0, delay = 0, target, isSafe }: Part,
  seconds: number,
) {
  const standing = { x: target[0], y: 0, z: target[1], lean: 0, roll: 0 };

  if (step === 'lobby' || step === 'question' || step === 'podium') {
    const above = Math.max(0, DROP_HEIGHT - fallOf(seconds, delay));
    const hop = isSafe && above === 0 ? hopOf(seconds) : 0;

    return { ...standing, x: home[0], z: home[1], y: ground + above + hop };
  }

  if (step === 'run') {
    const progress = Math.min(1, seconds / RUN_SECONDS);
    const eased = progress * progress * (3 - 2 * progress);
    const stride = progress < 1 ? Math.sin(progress * Math.PI * 9) : 0;

    return {
      x: home[0] + (target[0] - home[0]) * eased,
      y: Math.abs(stride) * 0.6,
      z: home[1] + (target[1] - home[1]) * eased,
      lean: progress < 1 ? -0.3 : 0,
      roll: stride * 0.15,
    };
  }

  if (isSafe) {
    return { ...standing, y: hopOf(seconds) };
  }

  return {
    ...standing,
    y: -fallOf(seconds, HANG_SECONDS),
    lean: Math.max(0, seconds - HANG_SECONDS) * 3,
    roll: Math.sin(seconds * 25) * 0.25,
  };
}
