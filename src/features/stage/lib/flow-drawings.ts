import { Color, MathUtils } from 'three';

import { scatter } from './scatter';

interface FlowColours {
  /** Most of the surface */
  deep: string;
  /** Around the bright lines */
  middle: string;
  /** The lines */
  bright: string;
}

/** The size of a drawing, in pixels. */
export const TILE = { width: 256, height: 256 };

const PLATES = Array.from({ length: 14 }, (_, index) => ({
  x: scatter(index + 0.25) * TILE.width,
  y: scatter(index + 0.75) * TILE.height,
}));

const wrapped = (distance: number, length: number) =>
  Math.min(Math.abs(distance), length - Math.abs(distance));

const crackAt = (x: number, y: number) => {
  let nearest = Infinity;
  let second = Infinity;

  for (const plate of PLATES) {
    const distance = Math.hypot(
      wrapped(x - plate.x, TILE.width),
      wrapped(y - plate.y, TILE.height),
    );

    if (distance < nearest) {
      second = nearest;

      nearest = distance;
    } else if (distance < second) {
      second = distance;
    }
  }

  return second - nearest;
};

const drawPixels = (
  context: CanvasRenderingContext2D,
  { deep, middle, bright }: FlowColours,
  shadesAt: (x: number, y: number) => { middle: number; deep: number },
) => {
  const image = context.createImageData(TILE.width, TILE.height);
  const colour = new Color();
  const middleColour = new Color(middle);
  const deepColour = new Color(deep);

  for (let index = 0; index < TILE.width * TILE.height; index += 1) {
    const shades = shadesAt(index % TILE.width, Math.floor(index / TILE.width));

    colour.set(bright).lerp(middleColour, shades.middle).lerp(deepColour, shades.deep);

    const { r, g, b } = colour.convertLinearToSRGB();

    image.data.set([r * 255, g * 255, b * 255, 255], index * 4);
  }

  context.putImageData(image, 0, 0);
};

/** Plates with bright cracks between them, for lava and water. */
export const platesOf = (colours: FlowColours) => (context: CanvasRenderingContext2D) => {
  drawPixels(context, colours, (x, y) => {
    const crack = crackAt(x, y);

    return {
      middle: MathUtils.smoothstep(crack, 4, 7),
      deep: MathUtils.smoothstep(crack, 14, 17),
    };
  });
};

/** Soft waves, for something thick. */
export const wavesOf = (colours: FlowColours) => (context: CanvasRenderingContext2D) => {
  drawPixels(context, colours, (x, y) => {
    const across = (x / TILE.width) * 2 * Math.PI;
    const along = (y / TILE.height) * 2 * Math.PI;
    const bend = Math.sin(across + Math.sin(along)) * 1.4 + Math.sin(across * 2 - along) * 0.7;
    const height = Math.sin(along * 3 + bend);

    return {
      middle: 1 - MathUtils.smoothstep(height, 0.8, 0.9),
      deep: 1 - MathUtils.smoothstep(height, 0.1, 0.25),
    };
  });
};

const CRATERS = [
  { x: 58, y: 62, radius: 26 },
  { x: 176, y: 40, radius: 15 },
  { x: 214, y: 128, radius: 30 },
  { x: 118, y: 134, radius: 12 },
  { x: 40, y: 176, radius: 17 },
  { x: 142, y: 208, radius: 24 },
  { x: 232, y: 218, radius: 10 },
  { x: 92, y: 236, radius: 8 },
];

const RIM = 5;

/** Craters with a bright rim, for the ground of a moon. */
export const cratersOf = (colours: FlowColours) => (context: CanvasRenderingContext2D) => {
  drawPixels(context, colours, (x, y) => {
    const toRim = Math.min(
      ...CRATERS.map(
        crater =>
          Math.hypot(wrapped(x - crater.x, TILE.width), wrapped(y - crater.y, TILE.height)) -
          crater.radius,
      ),
    );

    return {
      middle: MathUtils.smoothstep(toRim, RIM - 1, RIM + 1),
      deep: 1 - MathUtils.smoothstep(toRim, -1, 1),
    };
  });
};
