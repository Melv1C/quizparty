import type { ShownLook } from '@/features/character/lib/drawing';
import type { Look } from '@/features/character/lib/look';
import type { Gesture } from '@/features/game/lib/reactions';

const CHANGES: Record<Gesture, Partial<ShownLook>> = {
  dance: { face: 'happy' },
  laugh: { face: 'laughing' },
  clap: { face: 'happy' },
  rage: { face: 'grumpy', colour: 'red' },
  cry: { face: 'sad' },
  wave: { face: 'happy' },
};

export const lookAfter = (look: Look, isHappy: boolean) =>
  ({ ...look, face: isHappy ? 'laughing' : 'sad' }) satisfies ShownLook;

export const lookDuring = (look: Look, gesture: Gesture | undefined) =>
  (gesture === undefined ? look : { ...look, ...CHANGES[gesture] }) satisfies ShownLook;
