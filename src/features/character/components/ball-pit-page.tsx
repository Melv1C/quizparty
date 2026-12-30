import type { ReactNode } from 'react';

import { BallPitEdge } from '@/components/ball-pit-edge';
import type { Look } from '@/features/character/lib/look';
import { cn } from '@/lib/utils';

import { CharacterDrawing } from './drawings';

const CROWD: Look[] = [
  { colour: 'cyan', hat: 'viking', face: 'winking' },
  { colour: 'pink', hat: 'crown', face: 'laughing' },
  { colour: 'orange', hat: 'party', face: 'surprised' },
];

/** A page over the balls of the toy box, with characters in them up to the shoulders. `className` arranges its content. */
export function BallPitPage({ className, children }: { className: string; children: ReactNode }) {
  return (
    <div className="relative isolate px-safe">
      <main
        className={cn(
          'mx-auto flex min-h-dvh max-w-md flex-col justify-center px-5 pt-8 pb-44 lying:grid lying:max-w-3xl lying:grid-cols-2',
          className,
        )}
      >
        {children}
      </main>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-4 -z-10 flex justify-center gap-8 sm:gap-16 lying:hidden"
      >
        {CROWD.map(look => (
          <CharacterDrawing key={look.colour} look={look} className="h-36 even:-mt-3" />
        ))}
      </div>
      <BallPitEdge />
    </div>
  );
}
