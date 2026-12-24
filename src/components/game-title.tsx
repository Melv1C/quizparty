import { CHOICE_PAINTS, INK, PAINT } from '@/lib/paint';
import { SITE_NAME } from '@/lib/site';

const BLOCK = 20;

/** The name of the game, written with toy blocks. */
export function GameTitle() {
  return (
    <h1>
      <span className="sr-only">{SITE_NAME}</span>
      <svg aria-hidden viewBox="-3 -5 146 54">
        {SITE_NAME.toUpperCase()
          .split(' ')
          .map((word, row) => (
            <g key={word} transform={`translate(${(7 - word.length) * (BLOCK / 2)} ${row * 24})`}>
              {word.split('').map((letter, index) => (
                <g
                  // oxlint-disable-next-line react/no-array-index-key -- the title never changes
                  key={index}
                  transform={`translate(${index * BLOCK} ${index % 2}) rotate(${((index * 5 + row) % 7) - 3} 10 10)`}
                >
                  <rect
                    x={0.8}
                    y={0.8}
                    width={18.4}
                    height={18.4}
                    rx={4}
                    fill={CHOICE_PAINTS[(index + row) % CHOICE_PAINTS.length]}
                    stroke={INK}
                    strokeWidth={1.4}
                  />
                  <rect x={3.6} y={3.6} width={12.8} height={12.8} rx={2} fill={PAINT.cream} />
                  <text
                    x={10}
                    y={14.4}
                    textAnchor="middle"
                    fontSize={12.5}
                    fontWeight={900}
                    fill={INK}
                  >
                    {letter}
                  </text>
                </g>
              ))}
            </g>
          ))}
      </svg>
    </h1>
  );
}
