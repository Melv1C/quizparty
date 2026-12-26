import type { WebGLProgramParametersWithUniforms } from 'three';

const RIM = `
float rim = pow( 1.0 - saturate( dot( normal, normalize( vViewPosition ) ) ), 2.5 );
outgoingLight *= 1.0 + rim * 1.1;
outgoingLight += rim * 0.1 * reflectedLight.indirectDiffuse;
#include <opaque_fragment>`;

const GLOSS = `
float gloss = pow( saturate( dot( normal, vec3( 0.26, 0.66, 0.7 ) ) ), 90.0 );
outgoingLight += gloss * ( 0.5 * reflectedLight.indirectDiffuse + 0.12 );
#include <opaque_fragment>`;

type Shader = Pick<WebGLProgramParametersWithUniforms, 'fragmentShader'>;

/** The bright spot of the lamps on plastic, at a fixed place of the shape: much cheaper than the one of a Phong material. */
export const addGloss = (shader: Shader) => {
  shader.fragmentShader = shader.fragmentShader.replace('#include <opaque_fragment>', GLOSS);
};

/** Lights up the edges of a shape, as a lamp behind it would, so that it stands out from the world. */
export const addRim = (shader: Shader) => {
  shader.fragmentShader = shader.fragmentShader.replace('#include <opaque_fragment>', RIM);
};
