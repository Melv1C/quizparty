import { Color, Euler } from 'three';

import { Still } from '@/features/stage/components/still';
import { cratersOf } from '@/features/stage/lib/flow-drawings';
import { PIT } from '@/features/stage/lib/layout';
import type { Part } from '@/features/stage/lib/motion';
import { scatter } from '@/features/stage/lib/scatter';
import { SURFACE, somewhere } from '@/features/stage/lib/surface';
import { PAINT } from '@/lib/paint';

import { Astronaut } from './astronaut';
import { Floaters } from './parts/floaters';
import { Flow } from './parts/flow';
import { Puffs } from './parts/puffs';
import { Splash } from './parts/splash';
import { TitleBlocks } from './parts/title-blocks';
import { Earth, RingedPlanet } from './planets';
import { Flag, Lander, Rocket, Rover } from './spacecraft';

const MOON = { deep: '#8d83bd', middle: '#aca3d6', bright: '#cdc5ee' };
const drawMoon = cratersOf(MOON);
const DUST = '#ddd6f7';
const STARLIGHT = '#fff6d8';

const BLOCK_COLOURS = [PAINT.sun, PAINT.coral, PAINT.sky, PAINT.candy];

const HILLS = Array.from({ length: 13 }, (_, index) => ({
  x: (index - 6) * 8 + scatter(index) * 3,
  z: PIT.back - 5 - scatter(index + 0.6) * 5,
  radius: 7 + scatter(index + 0.3) * 4,
  height: 2 + scatter(index + 0.8) * 2.2,
  colour: new Color(MOON.middle).lerp(new Color(MOON.deep), scatter(index + 0.4)),
}));

const METEORITES = Array.from({ length: 24 }, (_, index) => {
  const [x, y, z] = somewhere(index + 0.35);

  return {
    spot: [x * 0.6, y + 0.5 + scatter(index + 0.6), z] satisfies [number, number, number],
    tilt: new Euler(scatter(index) * 6, scatter(index + 0.2) * 6, 0),
    size: 0.35 + scatter(index + 0.55) * 0.6,
    bounce: 0.4 + scatter(index + 0.9) * 0.6,
    colour: new Color(MOON.deep).lerp(new Color('#5d4f94'), scatter(index + 0.1)),
  };
});

const STARS = Array.from(
  { length: 130 },
  (_, index) =>
    [
      (scatter(index + 0.1) - 0.5) * 110,
      -4 + scatter(index + 0.5) * 26,
      PIT.back - 22 - scatter(index + 0.9) * 4,
    ] satisfies [number, number, number],
);

/** A toy moon: astronauts who hop between a rocket and a lander, and the Earth above its hills. */
export function Space({ step }: { step: Part['step'] }) {
  return (
    <>
      <Puffs spots={STARS} size={0.17} rise={0} seconds={7} colour={STARLIGHT} />
      <Earth position={[-1.4, 1.5, PIT.back - 12]} radius={6} />
      <Still>
        <RingedPlanet position={[17, 4, PIT.back - 15]} radius={2.2} />
        {HILLS.map(({ x, z, radius, height, colour }) => (
          <mesh key={x} position={[x, SURFACE - 0.5, z]} scale={[radius, height, radius]}>
            <sphereGeometry args={[1, 28, 10, 0, 2 * Math.PI, 0, Math.PI / 2]} />
            <meshLambertMaterial color={colour} />
          </mesh>
        ))}
        <Lander position={[-19, SURFACE, -11.5]} turn={0.5} />
        <Rocket position={[19.5, SURFACE, -12]} />
        <Flag position={[-18.6, SURFACE, -4.6]} />
        <Rover position={[17.4, SURFACE, -2]} turn={-0.6} />
      </Still>
      <Astronaut position={[-15.2, SURFACE, -2.4]} size={1.35} turn={0.6} colour={PAINT.coral} />
      <Astronaut position={[15.4, SURFACE, -10]} size={1.35} turn={-0.4} colour={PAINT.sky} />
      <Astronaut position={[-13.6, SURFACE, -14]} size={1.2} turn={0.3} colour={PAINT.sun} />
      <TitleBlocks colours={BLOCK_COLOURS} />
      <group position-y={SURFACE} rotation-x={-Math.PI / 2}>
        <Flow size={[120, 90]} tile={24} speed={0} draw={drawMoon} />
      </group>
      <Floaters step={step} pieces={METEORITES}>
        <dodecahedronGeometry args={[1]} />
      </Floaters>
      <Splash step={step} colour={DUST} glow={MOON.deep} />
    </>
  );
}
