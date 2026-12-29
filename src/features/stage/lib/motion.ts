import { slideOff } from '@/features/stage/lib/ruler/slide';

import { fallOf, GRAVITY, RISE_DELAY } from './fall/plunge';
import { swirlOf } from './fall/swirl';
import { START } from './layout';
import type { Part, Point } from './part';

const DROP_HEIGHT = 9;
const HANG_SECONDS = 0.35;
const SLIDE_SECONDS = 0.8;

const LAST_START = 1;
const RUN_UP_SECONDS = 0.65;
const CROUCH_SECONDS = 0.13;
const LEAP_SECONDS = 0.88;
const LANDING_SECONDS = 0.28;

const EDGE = { x: START.size[0] / 2 - 0.8, z: START.z - START.size[1] / 2 + 0.4 };

type Act = 'calm' | 'leaps' | 'cheers' | 'falls' | 'floats';

const STILL = { act: 'calm' as Act, y: 0, lean: 0, roll: 0, stride: 0, squash: 1, ground: 0 };

const mix = (from: Point, to: Point, progress: number) => ({
  x: from[0] + (to[0] - from[0]) * progress,
  z: from[1] + (to[1] - from[1]) * progress,
});

const easeOf = (progress: number) => progress * progress * (3 - 2 * progress);

const between = (from: Point, to: Point, progress: number) => mix(from, to, easeOf(progress));

const distanceOf = (from: Point, to: Point) => Math.hypot(to[0] - from[0], to[1] - from[1]);

const edgeOf = (home: Point, target: Point) =>
  [Math.max(-EDGE.x, Math.min(EDGE.x, mix(home, target, 0.45).x)), EDGE.z] satisfies Point;

type Way = Pick<Part, 'home' | 'target' | 'rise'>;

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

const leap = ({ target, rise = 0 }: Way, edge: Point, progress: number) => {
  const arc = 4 * progress * (1 - progress);
  const ground = rise * progress;

  return {
    ...STILL,
    ...mix(edge, target, progress),
    y: ground + arc * (1.5 + distanceOf(edge, target) * 0.12),
    ground,
    lean: 0.9 * progress - 0.65,
    squash: 1 + 0.18 * arc,
    act: 'leaps' as const,
  };
};

const runPoseOf = (way: Way, running: number) => {
  const { home, target, rise = 0 } = way;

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
    return leap(way, edge, leaping / LEAP_SECONDS);
  }

  const landing = Math.min(1, (leaping - LEAP_SECONDS) / LANDING_SECONDS);

  return {
    ...STILL,
    x: target[0],
    y: rise,
    z: target[1],
    ground: rise,
    squash: squashOf(landing),
  };
};

const hopOf = (seconds: number) => Math.abs(Math.sin(seconds * 6)) * 0.9;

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
  const act = outcome === 'wins' ? ('cheers' as const) : STILL.act;

  if (landed < 0) {
    return { ...STILL, act, x, y: ground + DROP_HEIGHT - fallOf(seconds, delay), z, ground };
  }

  return {
    ...STILL,
    act,
    x,
    y: ground + (outcome === 'wins' ? hopOf(Math.max(0, landed - LANDING_SECONDS)) : 0),
    z,
    ground,
    squash: squashOf(Math.min(1, landed / LANDING_SECONDS)),
  };
};

const fatePoseOf = (part: Part, seconds: number) => {
  const {
    target,
    rise = 0,
    runEnd = target,
    outcome,
    actsAt = 0,
    risesAt = actsAt + RISE_DELAY,
    piece,
    afloat = target,
    surface,
    orbit,
  } = part;

  const standing = { ...STILL, x: target[0], z: target[1], ground: rise };

  const late = seconds - actsAt;

  if (outcome !== 'falls' || late < 0) {
    return {
      ...standing,
      act: outcome === 'wins' && late >= 0 ? ('cheers' as const) : STILL.act,
      ...between(runEnd, target, Math.min(1, seconds / SLIDE_SECONDS)),
      y: rise + (outcome === 'wins' ? joyOf(Math.max(0, late)) : 0),
    };
  }

  const act = seconds < risesAt ? ('falls' as const) : ('floats' as const);

  if (orbit !== undefined) {
    return { ...standing, act, ...swirlOf({ target, rise, surface, orbit }, { seconds, late }) };
  }

  if (seconds >= risesAt) {
    const [x, z] = afloat;
    const { height, lean, roll } = floatOf(seconds - risesAt, x);

    return { ...standing, act, x, y: surface + height, z, lean, roll };
  }

  if (piece !== undefined) {
    return { ...standing, act, ...slideOff(piece, target[0], late) };
  }

  return {
    ...standing,
    act,
    y: rise - fallOf(late, HANG_SECONDS),
    lean: Math.max(0, late - HANG_SECONDS) * 3,
    roll: Math.sin(late * 25) * 0.25,
  };
};

/** The pose of a character, `seconds` after its step began. */
export function poseOf(part: Part, seconds: number) {
  if (part.step === 'reveal') {
    return fatePoseOf(part, seconds);
  }

  if (part.step === 'run') {
    return runPoseOf(part, seconds - (part.turn ?? 0) * LAST_START);
  }

  return waitPoseOf(part, seconds);
}
