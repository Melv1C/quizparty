import { Still } from '@/features/stage/components/still';
import { Puffs } from '@/features/stage/components/worlds/parts/puffs';
import { TitleBlocks } from '@/features/stage/components/worlds/parts/title-blocks';
import { PIT } from '@/features/stage/lib/layout';
import { scatter } from '@/features/stage/lib/scatter';
import { PAINT } from '@/lib/paint';

import { Astronaut } from './astronaut';
import { BlackHole } from './black-hole';
import { Meteorites } from './meteorites';
import { Earth, RingedPlanet } from './planets';
import { Rocket } from './rocket';

const STARLIGHT = '#fff6d8';

const BLOCK_COLOURS = [PAINT.sun, PAINT.coral, PAINT.sky, PAINT.candy];

const STARS = Array.from(
  { length: 130 },
  (_, index) =>
    [
      (scatter(index + 0.1) - 0.5) * 110,
      -8 + scatter(index + 0.5) * 30,
      PIT.back - 18 - scatter(index + 0.9) * 8,
    ] satisfies [number, number, number],
);

/** Space around a black hole: astronauts who drift between a rocket and the planets. */
export function Space() {
  return (
    <>
      <BlackHole />
      <Meteorites />
      <Puffs spots={STARS} size={0.17} rise={0} seconds={7} colour={STARLIGHT} />
      <Earth position={[-1.4, 1.5, PIT.back - 12]} radius={6} />
      <Still>
        <RingedPlanet position={[17, 4, PIT.back - 15]} radius={2.2} />
        <Rocket position={[18.5, -1.5, -13]} tilt={[-0.25, -0.35, 0.5]} />
      </Still>
      <Astronaut position={[-17, -1.5, -8]} size={1.35} turn={0.6} colour={PAINT.coral} />
      <Astronaut position={[16.5, -4, -3]} size={1.35} turn={-0.4} colour={PAINT.sky} />
      <Astronaut position={[-15.5, -2.5, -16]} size={1.2} turn={0.3} colour={PAINT.sun} />
      <TitleBlocks colours={BLOCK_COLOURS} />
    </>
  );
}
