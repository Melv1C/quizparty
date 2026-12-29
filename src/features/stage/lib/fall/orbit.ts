import { MathUtils } from 'three';

import type { Part } from '@/features/stage/lib/motion';

import type { Hole } from './hole';

const ORBIT = { x: 9, z: 2, seconds: 45 };
const FULL_TURN = 2 * Math.PI;

const STEPS = 240;

const paceAt = (step: number) => {
  const angle = ((step + 0.5) / STEPS) * FULL_TURN;

  return Math.hypot(ORBIT.x * Math.sin(angle), ORBIT.z * Math.cos(angle));
};

const wayTo = () => {
  const way = [0];
  let length = 0;

  for (let step = 0; step < STEPS; step += 1) {
    length += paceAt(step);

    way.push(length);
  }

  return way;
};

const WAY = wayTo();

const angleAt = (share: number) => {
  const turns = Math.floor(share);
  const way = (share - turns) * (WAY.at(-1) ?? 1);
  const step = WAY.findLastIndex(start => start <= way);
  const [start, end] = [WAY[step], WAY[step + 1]];

  return (turns + (step + (way - start) / (end - start)) / STEPS) * FULL_TURN;
};

const placeAt = ({ z }: Hole, angle: number, reach: number) => ({
  x: ORBIT.x * reach * Math.cos(angle),
  z: z + ORBIT.z * reach * Math.sin(angle),
});

/** A place on the orbit, `share` of the way round it. The same share is always as long, so everyone keeps their distance. */
export const orbitAt = (hole: Hole, share: number) => placeAt(hole, angleAt(share), 1);

/** Gives each of those who fall a place on the orbit, as far from the others as it can be. */
export const joinOrbit = <Player extends Pick<Part, 'outcome'>>(
  parts: Player[],
  hole: Hole | null,
) => {
  const falling = parts.filter(({ outcome }) => outcome === 'falls');

  return parts.map(part =>
    hole === null || part.outcome !== 'falls'
      ? part
      : { ...part, orbit: { hole, share: falling.indexOf(part) / falling.length } },
  );
};

const DIP = 0.55;
const LEAST_TURN = Math.PI / 3;

/** How long someone swirls before they settle on the orbit. */
export const SWIRL_SECONDS = 2.4;

/** The pose of someone who fell from `target` `late` seconds ago: they swirl, then go round the hole. */
export const swirlOf = (
  {
    target: [x, z],
    surface,
    orbit,
  }: Pick<Part, 'target' | 'surface'> & Required<Pick<Part, 'orbit'>>,
  { seconds, late }: { seconds: number; late: number },
) => {
  const { hole, share } = orbit;
  const progress = Math.min(1, late / SWIRL_SECONDS);
  const sinking = MathUtils.smoothstep(progress, 0, 0.7);
  const turning = MathUtils.smoothstep(progress, 0.25, 1);

  const [across, along] = [x / ORBIT.x, (z - hole.z) / ORBIT.z];
  const from = Math.atan2(along, across);
  const arrival = angleAt(share + (seconds - late + SWIRL_SECONDS) / ORBIT.seconds);
  const angle = angleAt(share + seconds / ORBIT.seconds);
  const turns = Math.ceil((from + LEAST_TURN - arrival) / FULL_TURN) * FULL_TURN;
  const reach = MathUtils.lerp(Math.hypot(across, along), 1, turning);
  const settled = Math.max(0, late - SWIRL_SECONDS);
  const tumble = Math.min(1, settled);

  return {
    ...placeAt(
      hole,
      MathUtils.lerp(from, angle + turns, turning),
      reach - DIP * Math.sin(turning * Math.PI),
    ),
    y: surface * sinking + Math.sin(settled * 1.6) * 0.18,
    lean: -0.12 * turning,
    roll: turning * FULL_TURN + tumble * Math.sin(settled * 0.9 + share * FULL_TURN) * 0.3,
    squash: 1 + 0.35 * Math.sin(progress * Math.PI),
  };
};
