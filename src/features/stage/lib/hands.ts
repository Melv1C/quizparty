import { poseOf, RISE_DELAY, type Part } from './motion';

type Place = [y: number, z: number];

type Hand = [x: number, y: number, z: number];

export type Hands = [left: Hand, right: Hand];

export const onSides = (x: number, left: Place, right = left) =>
  [
    [-x, ...left],
    [x, ...right],
  ] satisfies Hands;

/** Where the hands of a character should be, around its feet, `seconds` after its step began. */
export function handsOf(part: Part, seconds: number) {
  const { step, outcome, actsAt = 0, risesAt = actsAt + RISE_DELAY, isHolding = false } = part;
  const isActing = step === 'podium' || (step === 'reveal' && seconds >= actsAt);

  if (isActing && outcome === 'falls') {
    if (seconds >= risesAt) {
      const paddle = Math.sin(seconds * 4) * 0.15;

      return onSides(0.8, [1.2 + paddle, 0.2], [1.2 - paddle, 0.2]);
    }

    const wave = Math.sin(seconds * 24) * 0.6;

    return onSides(0.75, [1.9 + wave, 0.1], [1.9 - wave, 0.1]);
  }

  if (isHolding) {
    return onSides(0.75, [3.35, 0.3]);
  }

  if (isActing && outcome === 'wins') {
    const pump = Math.sin(seconds * 12) * 0.28;

    return onSides(0.7, [2.4 + pump, 0.1], [2.4 - pump, 0.1]);
  }

  const { stride, isLeaping } = poseOf(part, seconds);

  if (isLeaping) {
    const flap = Math.sin(seconds * 26) * 0.2;

    return onSides(0.8, [2.1 + flap, -0.1]);
  }

  const swing = stride * 0.75;

  return onSides(0.64, [0.85, swing], [0.85, -swing]);
}
