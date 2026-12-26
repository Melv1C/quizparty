import { useId } from 'react';

import { INK, PAINT } from '@/lib/paint';

const COLOURS = [PAINT.coral, PAINT.sky, PAINT.candy, PAINT.leaf, PAINT.grape];

const RADIUS = 24;
const STEP = 34;

const HEIGHTS = 3;
const COUNT = COLOURS.length * HEIGHTS;

const WIDTH = COUNT * STEP;

const ROWS = [
  { shift: STEP / 2, top: 28, colour: 1 },
  { shift: 0, top: 64, colour: 0 },
];

const BALLS = ROWS.flatMap(({ shift, top, colour }) =>
  Array.from({ length: COUNT + 2 }, (_, index) => ({
    x: index * STEP + shift - (shift === 0 ? 0 : STEP),
    y: top + ((index % COUNT) % HEIGHTS) * 5,
    colour: COLOURS[((index % COUNT) * 3 + colour) % COLOURS.length],
  })),
);

/** The balls of the toy box, along the bottom of the nearest `relative` parent, which keeps `pb-28` free for them. */
export function BallPitEdge() {
  const id = useId();

  return (
    <svg aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-24 w-full">
      <pattern id={id} width={WIDTH} height={96} patternUnits="userSpaceOnUse">
        {BALLS.map(({ x, y, colour }) => (
          <circle
            key={`${x} ${y}`}
            cx={x}
            cy={y}
            r={RADIUS}
            fill={colour}
            stroke={INK}
            strokeWidth={3}
          />
        ))}
      </pattern>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
