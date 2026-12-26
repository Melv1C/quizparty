import * as z from 'zod';

const SCREENS = {
  tv: { key: 'sound', volume: 0.7 },
  remote: { key: 'remote-sound', volume: 0.2 },
};

const settingsSchema = z.object({ volume: z.number().min(0).max(1), isMuted: z.boolean() });

export type SoundScreen = keyof typeof SCREENS;

export type SoundSettings = z.infer<typeof settingsSchema>;

export const readSoundSettings = (screen: SoundScreen) => {
  const { key, volume } = SCREENS[screen];
  const kept: unknown = JSON.parse(localStorage.getItem(key) ?? 'null');

  return settingsSchema.safeParse(kept).data ?? { volume, isMuted: false };
};

export const keepSoundSettings = (screen: SoundScreen, settings: SoundSettings) => {
  localStorage.setItem(SCREENS[screen].key, JSON.stringify(settings));
};
