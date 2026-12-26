import type { Gesture } from '@/features/game/lib/reactions';

import type { Face } from './drawing';
import type { Look } from './look';

/** A look as the screens draw it: a gesture has a face that players cannot pick. */
export type ShownLook = Omit<Look, 'face'> & { face: Face };

const CHANGES: Record<Gesture, Partial<ShownLook>> = {
  dance: { face: 'happy' },
  laugh: { face: 'laughing' },
  clap: { face: 'happy' },
  rage: { face: 'grumpy', colour: 'red' },
  cry: { face: 'sad' },
  wave: { face: 'happy' },
};

/** What a character looks like once its player knows their result. */
export const lookAfter = (look: Look, isHappy: boolean) =>
  ({ ...look, face: isHappy ? 'laughing' : 'sad' }) satisfies ShownLook;

/** What a character looks like during a gesture. */
export const lookDuring = (look: Look, gesture: Gesture | undefined) =>
  (gesture === undefined ? look : { ...look, ...CHANGES[gesture] }) satisfies ShownLook;
