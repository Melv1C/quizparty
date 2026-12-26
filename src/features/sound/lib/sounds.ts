import { gestureSchema } from '@/features/game/lib/reactions';
import { WORLDS } from '@/features/game/lib/worlds';

export const REACTION_CUES = [
  'line',
  ...gestureSchema.options.map(gesture => `gesture-${gesture}` as const),
] as const;

export const CUES = [
  'join',
  'answer',
  'run',
  'right',
  'ranking',
  'podium',
  ...WORLDS.map(world => `fall-${world}` as const),
  ...REACTION_CUES,
] as const;

export const MUSICS = ['lobby', 'countdown'] as const;

/** An effect. Its file is `public/sounds/<cue>.mp3`. */
export type Cue = (typeof CUES)[number];

/** What loops in the background. Its file is `public/sounds/<music>.mp3`. */
export type Music = (typeof MUSICS)[number];
