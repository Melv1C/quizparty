import { useFrame } from '@react-three/fiber';
import { use, useRef } from 'react';
import { Color, LatheGeometry, MathUtils, ShaderMaterial, Vector2, type Group } from 'three';

import { AMBIENCES, SuspenseContext } from '@/features/stage/lib/ambience';
import { BELOW_ORBIT, HoleContext } from '@/features/stage/lib/fall/hole';

import { Meteorites } from './meteorites';

const DISC = { inner: 2.3, outer: 34, flatness: 0.62 };
const FUNNEL = { steps: 32, depth: 5, neck: 0.1 };
const GLIDE = 1.6;
const DIM = 0.6;

const PROFILE = Array.from({ length: FUNNEL.steps + 1 }, (_, step) => {
  const radius = FUNNEL.neck * (DISC.outer / FUNNEL.neck) ** (step / FUNNEL.steps);

  return new Vector2(radius, -FUNNEL.depth * (DISC.inner / (radius + DISC.inner)) ** 2);
}).toReversed();

const FUNNEL_SHAPE = new LatheGeometry(PROFILE, 72);

const VERTEX = `
varying vec2 place;

void main() {
  place = position.xz;
  gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`;

const FRAGMENT = `
uniform float time;
uniform float light;
uniform vec3 hot;
uniform vec3 warm;
uniform vec3 cool;
uniform vec3 glow;
uniform vec3 night;
varying vec2 place;

void main() {
  float far = length( place );
  float winding = log( far );
  float angle = atan( place.y, place.x );
  float wobble = 0.5 * sin( angle * 2.0 + winding * 3.0 - time * 0.5 );
  float arms = sin( angle * 3.0 + winding * 7.0 + wobble - time * 1.1 );
  float wisps = sin( angle * 5.0 + winding * 13.0 - wobble * 2.0 - time * 1.7 );
  float heat = 1.0 - smoothstep( ${DISC.inner.toFixed(1)}, 15.0, far );
  float edge = fwidth( arms ) + 0.02;

  vec3 colour = mix( cool, warm, smoothstep( 0.25, 0.7, heat ) );
  vec3 bright = mix( mix( glow, warm, smoothstep( 0.1, 0.5, heat ) ), hot, smoothstep( 0.4, 0.8, heat ) );
  colour = mix( colour, bright, 0.75 * smoothstep( 0.35 - edge, 0.35 + edge, arms ) );
  colour = mix( colour, bright, 0.4 * smoothstep( 0.6 - edge, 0.6 + edge, wisps ) );
  colour = mix( colour, hot, smoothstep( 0.86, 0.95, heat ) );
  colour = mix( vec3( 0.0 ), colour, smoothstep( ${DISC.inner.toFixed(1)}, ${(DISC.inner + 0.15).toFixed(2)}, far ) );

  float veil = 1.0 - smoothstep( 13.0, ${DISC.outer.toFixed(1)}, far );
  gl_FragColor = vec4( mix( night, colour, veil ) * light, 1.0 );
  #include <colorspace_fragment>
}`;

const UNIFORMS = {
  time: { value: 0 },
  light: { value: 1 },
  hot: { value: new Color('#fff0b8') },
  warm: { value: new Color('#ff8a3d') },
  cool: { value: new Color('#5a2db0') },
  glow: { value: new Color('#8f45d6') },
  night: { value: new Color(AMBIENCES.space.background) },
};

const MATERIAL = new ShaderMaterial({
  uniforms: UNIFORMS,
  vertexShader: VERTEX,
  fragmentShader: FRAGMENT,
});

/** The hole at the bottom of space, and the bright disc that swirls into it with its rocks. It glides to the middle of the orbit of those who fall. */
export function BlackHole() {
  const hole = use(HoleContext);
  const suspenseRef = use(SuspenseContext);
  const groupRef = useRef<Group>(null);

  useFrame(({ clock }, delta) => {
    UNIFORMS.time.value = clock.elapsedTime;

    UNIFORMS.light.value = MathUtils.lerp(1, DIM, suspenseRef.current);

    if (groupRef.current !== null && hole !== null) {
      groupRef.current.position.z = MathUtils.damp(
        groupRef.current.position.z,
        hole.z + BELOW_ORBIT.z,
        GLIDE,
        delta,
      );
    }
  });

  return (
    <group ref={groupRef} position-y={BELOW_ORBIT.y}>
      <mesh geometry={FUNNEL_SHAPE} material={MATERIAL} renderOrder={2} scale-z={DISC.flatness} />
      <Meteorites flatness={DISC.flatness} />
    </group>
  );
}
