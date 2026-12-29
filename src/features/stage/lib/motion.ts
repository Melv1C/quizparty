import type { Piece } from './fall/break-ruler';
import type { Hole } from './fall/hole';
import { swirlOf } from './fall/orbit';
import { slideOff } from './fall/slide';

type Point = [x: number, z: number];

const GRAVITY = 30;
const DROP_HEIGHT = 9;
const HANG_SECONDS = 0.35;
const SLIDE_SECONDS = 0.8;

const LAST_START = 1;
const RUN_UP_SECONDS = 0.65;
const CROUCH_SECONDS = 0.13;
const LEAP_SECONDS = 0.88;
const LANDING_SECONDS = 0.28;

/** The platform they wait on, then leap from. */
export const START = { size: [14, 6] satisfies Point, z: 3.9 };

const EDGE = { x: START.size[0] / 2 - 0.8, z: START.z - START.size[1] / 2 + 0.4 };

/** Where a character plays this round, and what happens to it. */
export interface Part {
  /** The `reveal` begins with the first tremor, and lasts until the next question */
  step: 'lobby' | 'question' | 'run' | 'reveal' | 'podium';
  home: Point;
  /** The height of the ground at home */
  ground?: number;
  /** The seconds before it drops from the sky */
  delay?: number;
  target: Point;
  /** PROTOTYPE: the height of the target */
  rise?: number;
  /** When it starts to run, from 0 for the first one to 1 for the last one */
  turn?: number;
  /** Where the run ended, when the reveal moves the target */
  runEnd?: Point;
  outcome: 'wins' | 'stays' | 'falls';
  /** When the reveal makes them fall or jump for joy, in seconds after the first tremor */
  actsAt?: number;
  /** When they come back up after a fall */
  risesAt?: number;
  /** What they slide off when they fall from the ruler */
  piece?: Piece | undefined;
  /** Where they come back up after a fall, when it is not the target */
  afloat?: Point;
  /** Their place around the black hole that they fall into, `share` of the way round it */
  orbit?: { hole: Hole; share: number } | undefined;
  /** The height of their feet when they float at the bottom of the world */
  surface: number;
  /** Whether their hands hold a sign over their head */
  isHolding?: boolean;
}

/** How far something has fallen after `seconds`, once it has hung in the air for a moment. */
export const fallOf = (seconds: number, hang = 0) =>
  (GRAVITY * Math.max(0, seconds - hang) ** 2) / 2;

const STILL = { y: 0, lean: 0, roll: 0, stride: 0, squash: 1, isLeaping: false };

const mix = (from: Point, to: Point, progress: number) => ({
  x: from[0] + (to[0] - from[0]) * progress,
  z: from[1] + (to[1] - from[1]) * progress,
});

const easeOf = (progress: number) => progress * progress * (3 - 2 * progress);

const between = (from: Point, to: Point, progress: number) => mix(from, to, easeOf(progress));

const distanceOf = (from: Point, to: Point) => Math.hypot(to[0] - from[0], to[1] - from[1]);

const edgeOf = (home: Point, target: Point) =>
  [Math.max(-EDGE.x, Math.min(EDGE.x, mix(home, target, 0.45).x)), EDGE.z] satisfies Point;

const squashOf = (progress: number) => 1 - 0.38 * Math.sin(progress * Math.PI);

const runUp = (home: Point, edge: Point, progress: number) => {
  const stride = Math.sin(progress * distanceOf(home, edge) * 2.9);

  return {
    ...STILL,
    ...mix(home, edge, progress),
    y: Math.abs(stride) * 0.35,
    lean: -0.3,
    roll: stride * 0.12,
    stride,
  };
};

const leap = (edge: Point, target: Point, progress: number) => {
  const arc = 4 * progress * (1 - progress);

  return {
    ...STILL,
    ...mix(edge, target, progress),
    y: arc * (1.5 + distanceOf(edge, target) * 0.12),
    lean: 0.9 * progress - 0.65,
    squash: 1 + 0.18 * arc,
    isLeaping: true,
  };
};

const runPoseOf = (home: Point, target: Point, running: number) => {
  if (running <= 0 || distanceOf(home, target) === 0) {
    return { ...STILL, x: home[0], z: home[1] };
  }

  const edge = edgeOf(home, target);

  if (running < RUN_UP_SECONDS) {
    return runUp(home, edge, running / RUN_UP_SECONDS);
  }

  const crouching = running - RUN_UP_SECONDS;

  if (crouching < CROUCH_SECONDS) {
    return { ...STILL, x: edge[0], z: edge[1], squash: squashOf(crouching / CROUCH_SECONDS) };
  }

  const leaping = crouching - CROUCH_SECONDS;

  if (leaping < LEAP_SECONDS) {
    return leap(edge, target, leaping / LEAP_SECONDS);
  }

  const landing = Math.min(1, (leaping - LEAP_SECONDS) / LANDING_SECONDS);

  return { ...STILL, x: target[0], z: target[1], squash: squashOf(landing) };
};

const hopOf = (seconds: number) => Math.abs(Math.sin(seconds * 6)) * 0.9;

/** How long those who fall stay under, in seconds. */
export const RISE_DELAY = 1.7;

const RISE_SECONDS = 0.45;
const RISE_DEPTH = 4;
const RISE_LEAP = 1.2;

const floatOf = (seconds: number, seed: number) => {
  const progress = Math.min(1, seconds / RISE_SECONDS);

  return {
    height:
      Math.sin(progress * Math.PI) * RISE_LEAP -
      RISE_DEPTH * (1 - progress) +
      Math.sin(seconds * 2.2 + seed) * 0.18,
    lean: -0.12,
    roll: Math.sin(seconds * 1.7 + seed) * 0.12,
  };
};

const CALM_SECONDS = 1.4;

const joyOf = (seconds: number) => hopOf(seconds) * (1 - 0.7 * Math.min(1, seconds / CALM_SECONDS));

const DROP_SECONDS = Math.sqrt((2 * DROP_HEIGHT) / GRAVITY);

const waitPoseOf = ({ home: [x, z], ground = 0, delay = 0, outcome }: Part, seconds: number) => {
  const landed = seconds - delay - DROP_SECONDS;

  if (landed < 0) {
    return { ...STILL, x, y: ground + DROP_HEIGHT - fallOf(seconds, delay), z };
  }

  return {
    ...STILL,
    x,
    y: ground + (outcome === 'wins' ? hopOf(Math.max(0, landed - LANDING_SECONDS)) : 0),
    z,
    squash: squashOf(Math.min(1, landed / LANDING_SECONDS)),
  };
};

/** The pose of a character, `seconds` after its step began. */
export function poseOf(part: Part, seconds: number) {
  const {
    step,
    home,
    target,
    turn = 0,
    runEnd = target,
    outcome,
    actsAt = 0,
    risesAt = actsAt + RISE_DELAY,
    piece,
    afloat = target,
    surface,
    orbit,
    rise = 0,
  } = part;

  const standing = { ...STILL, x: target[0], z: target[1] };

  if (step === 'lobby' || step === 'question' || step === 'podium') {
    return waitPoseOf(part, seconds);
  }

  if (step === 'run') {
    const running = seconds - turn * LAST_START;
    const pose = runPoseOf(home, target, running);
    const climbed = (running - RUN_UP_SECONDS - CROUCH_SECONDS) / LEAP_SECONDS;

    return { ...pose, y: pose.y + rise * Math.min(1, Math.max(0, climbed)) };
  }

  const late = seconds - actsAt;

  if (outcome !== 'falls' || late < 0) {
    return {
      ...standing,
      ...between(runEnd, target, Math.min(1, seconds / SLIDE_SECONDS)),
      y: rise + (outcome === 'wins' ? joyOf(Math.max(0, late)) : 0),
    };
  }

  if (orbit !== undefined) {
    const swirl = swirlOf({ target, surface, orbit }, { seconds, late });

    return { ...standing, ...swirl, y: swirl.y + rise * Math.max(0, 1 - late) };
  }

  if (seconds >= risesAt) {
    const [x, z] = afloat;
    const { height, lean, roll } = floatOf(seconds - risesAt, x);

    return { ...standing, x, y: surface + height, z, lean, roll };
  }

  if (piece !== undefined) {
    return { ...standing, ...slideOff(piece, target[0], late) };
  }

  return {
    ...standing,
    y: rise - fallOf(late, HANG_SECONDS),
    lean: Math.max(0, late - HANG_SECONDS) * 3,
    roll: Math.sin(late * 25) * 0.25,
  };
}
