import { INK, PAINT } from '@/lib/paint';

const COLOURS = [PAINT.coral, PAINT.sky, PAINT.candy, PAINT.leaf, PAINT.grape];

const BALLS = Array.from({ length: 34 }, (_, index) => ({
  x: (index % 17) * 12 + (index < 17 ? 6 : 0),
  y: index < 17 ? 14 + (index % 3) * 2 : 26 + (index % 2) * 3,
  colour: COLOURS[(index * 3 + (index < 17 ? 1 : 0)) % COLOURS.length],
}));

/** The balls of the toy box, along the bottom of the nearest `relative` parent, which keeps `pb-28` free for them. */
export function BallPitEdge() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 192 34"
      preserveAspectRatio="xMidYMax slice"
      className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-24 w-full"
    >
      {BALLS.map(({ x, y, colour }) => (
        <circle
          key={`${x} ${y}`}
          cx={x}
          cy={y}
          r={8.5}
          fill={colour}
          stroke={INK}
          strokeWidth={1}
        />
      ))}
    </svg>
  );
}
