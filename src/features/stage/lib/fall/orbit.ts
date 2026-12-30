import type { Part } from '@/features/stage/lib/part';

import type { Hole } from './hole';

/** The oval that those who fell go round, and how long a turn takes. */
export const ORBIT = { x: 9, z: 2, seconds: 45 };
export const FULL_TURN = 2 * Math.PI;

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

export const angleAt = (share: number) => {
  const turns = Math.floor(share);
  const way = (share - turns) * (WAY.at(-1) ?? 1);
  const step = WAY.findLastIndex(start => start <= way);
  const [start, end] = [WAY[step], WAY[step + 1]];

  return (turns + (step + (way - start) / (end - start)) / STEPS) * FULL_TURN;
};

/** A place on the orbit, `share` of the way round it. The same share is always as long, so everyone keeps their distance. */
export const orbitAt = ({ z }: Hole, share: number) => {
  const angle = angleAt(share);

  return { x: ORBIT.x * Math.cos(angle), z: z + ORBIT.z * Math.sin(angle) };
};

const PLACES = 16;

/** Where someone who goes round the hole may be, their feet at the height `float`. */
export const orbitPlaces = (hole: Hole, float: number) =>
  Array.from({ length: PLACES }, (_, place) => {
    const { x, z } = orbitAt(hole, place / PLACES);

    return [x, float, z] satisfies [number, number, number];
  });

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
