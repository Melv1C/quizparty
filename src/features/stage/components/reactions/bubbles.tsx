import type { Ref } from 'react';

import { COLOURS } from '@/features/character/lib/drawing';
import { LINES } from '@/features/game/lib/lines';
import type { speakersOf } from '@/features/stage/lib/reactions/bubbles';

/** What the characters say, over the scene, with a tail in the colour of who speaks. `BubbleMove` puts each bubble in its place. */
export function Bubbles({
  ref,
  speakers,
}: {
  ref: Ref<HTMLDivElement>;
  speakers: ReturnType<typeof speakersOf>;
}) {
  return (
    <div className="@container pointer-events-none absolute inset-0 z-10 overflow-hidden">
      <div ref={ref} aria-hidden>
        {speakers.map(({ name, colour, line: { moment, index }, beganAt }) => (
          <div key={`${name} ${beganAt}`} className="invisible absolute top-0 left-0">
            <div className="relative duration-200 zoom-in-50 fade-in motion-safe:animate-in">
              <p className="rounded-2xl border-2 bg-card px-3 py-1 text-sm font-display whitespace-nowrap @md:text-xl @5xl:rounded-3xl @5xl:border-4 @5xl:px-6 @5xl:py-2 @5xl:text-4xl">
                <span hidden>{name} : </span>
                {LINES[moment][index]}
              </p>
              <svg
                viewBox="0 0 20 20"
                preserveAspectRatio="none"
                className="absolute top-full left-0 w-4 -translate-x-1/2 overflow-visible stroke-border stroke-2 @5xl:w-9 @5xl:stroke-4"
              >
                <path
                  fill={COLOURS[colour].paint}
                  d="M0 0L10 20L20 0"
                  vectorEffect="non-scaling-stroke"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
