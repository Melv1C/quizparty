import * as z from 'zod';

const KEY = 'sound';

const settingsSchema = z.object({ volume: z.number().min(0).max(1), isMuted: z.boolean() });

export type SoundSettings = z.infer<typeof settingsSchema>;

export const readSoundSettings = () => {
  const kept: unknown = JSON.parse(localStorage.getItem(KEY) ?? 'null');

  return settingsSchema.safeParse(kept).data ?? { volume: 0.7, isMuted: false };
};

export const keepSoundSettings = (settings: SoundSettings) => {
  localStorage.setItem(KEY, JSON.stringify(settings));
};
