import type { Look } from '@/features/character/lib/look';

import { CharacterDrawing } from './drawings';

const CROWD: Look[] = [
  { colour: 'cyan', hat: 'viking', face: 'winking' },
  { colour: 'pink', hat: 'crown', face: 'laughing' },
  { colour: 'orange', hat: 'party', face: 'surprised' },
];

/** Characters up to the shoulders in the balls along the bottom of the page, which keeps `pb-44` free for them. */
export function Crowd() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 bottom-4 -z-10 flex justify-center gap-8 sm:gap-16 lying:hidden"
    >
      {CROWD.map(look => (
        <CharacterDrawing key={look.colour} look={look} className="h-36 even:-mt-3" />
      ))}
    </div>
  );
}
