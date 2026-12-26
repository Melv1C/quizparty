import { CharacterDrawing } from '@/features/character/components/drawings';
import { lookAfter, lookDuring } from '@/features/character/lib/gesture-look';
import type { Gesture } from '@/features/game/lib/reactions';
import type { PlayerView } from '@/features/game/lib/screen-view';
import { cn } from '@/lib/utils';

const MOVES: Record<Gesture, string> = {
  dance: 'motion-safe:animate-dance',
  laugh: 'motion-safe:animate-laugh',
  clap: 'motion-safe:animate-clap',
  rage: 'motion-safe:animate-rage',
  cry: 'motion-safe:animate-cry',
  wave: 'motion-safe:animate-wave',
};

/** The character of a player who knows their result: it plays their gestures. `className` gives its height. */
export function ReactingCharacter({
  player: { look, gesture },
  mood,
  className,
}: {
  player: PlayerView;
  mood: 'happy' | 'sad' | 'calm';
  className: string;
}) {
  const calmLook = mood === 'calm' ? look : lookAfter(look, mood === 'happy');

  return (
    <div
      className={cn(
        'shrink-0',
        gesture === null
          ? {
              happy: 'motion-safe:animate-hop',
              sad: 'origin-bottom motion-safe:animate-slump',
              calm: '',
            }[mood]
          : MOVES[gesture.gesture],
      )}
    >
      <CharacterDrawing
        look={gesture === null ? calmLook : lookDuring(look, gesture.gesture)}
        className={className}
      />
    </div>
  );
}
