import { Volume2, VolumeX } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

import { Panel } from '@/components/panel';
import { Button } from '@/components/ui/button';
import { cuesBetween, fallsBetween, musicOf, type HeardView } from '@/features/sound/lib/cues';
import { openPlayer } from '@/features/sound/lib/player';
import {
  keepSoundSettings,
  readSoundSettings,
  type SoundScreen,
  type SoundSettings,
} from '@/features/sound/lib/sound-settings';
import { cn } from '@/lib/utils';

/** The music and the effects of the game, with their controls. */
export function GameSound({
  view,
  screen,
  isOverStage = false,
}: {
  view: HeardView;
  screen: SoundScreen;
  /** On the small stage of a phone during a game, only the button to mute stays */
  isOverStage?: boolean;
}) {
  const playerRef = useRef<ReturnType<typeof openPlayer>>(null);
  const viewRef = useRef(view);
  const [isBlocked, setIsBlocked] = useState(false);
  const [settings, setSettings] = useState(() => readSoundSettings(screen));
  const { volume, isMuted } = settings;

  useEffect(() => {
    const player = openPlayer(setIsBlocked);

    playerRef.current = player;

    return () => {
      player.close();
    };
  }, []);

  useEffect(() => {
    playerRef.current?.setVolume(isMuted ? 0 : volume);
  }, [volume, isMuted]);

  useEffect(() => {
    playerRef.current?.setMusic(musicOf(view), view.round?.isPaused === true);

    for (const cue of cuesBetween(viewRef.current, view)) {
      playerRef.current?.play(cue);
    }

    for (const seconds of fallsBetween(viewRef.current, view)) {
      playerRef.current?.play(`fall-${view.world}`, seconds);
    }

    viewRef.current = view;
  }, [view]);

  const change = (changed: Partial<SoundSettings>) => {
    const next = { ...settings, ...changed };

    playerRef.current?.unblock();

    setSettings(next);

    keepSoundSettings(screen, next);
  };

  return (
    <section aria-label="Son">
      {isBlocked && !isMuted ? (
        <Button
          size={screen === 'tv' ? 'tv' : 'default'}
          variant="outline"
          onClick={() => {
            change({});
          }}
        >
          <Volume2 aria-hidden />
          Active le son
        </Button>
      ) : (
        <Panel
          className={cn(
            'flex items-center gap-1 rounded-2xl border-2 pl-3 shadow-none',
            isOverStage && 'pointer-coarse:portrait:pl-0 pointer-coarse:short:pl-0',
          )}
        >
          <input
            type="range"
            aria-label="Volume"
            min={0}
            max={1}
            step={0.05}
            value={volume}
            className={cn(
              'h-11 accent-card-foreground',
              screen === 'tv' ? 'w-32' : 'w-28',
              isOverStage && 'pointer-coarse:portrait:hidden pointer-coarse:short:hidden',
            )}
            onChange={event => {
              change({ volume: event.target.valueAsNumber, isMuted: false });
            }}
          />
          <Button
            size={screen === 'tv' ? 'tv-icon' : 'icon'}
            variant="ghost"
            aria-label="Couper le son"
            aria-pressed={isMuted}
            onClick={() => {
              change({ isMuted: !isMuted });
            }}
          >
            {isMuted ? <VolumeX aria-hidden /> : <Volume2 aria-hidden />}
          </Button>
        </Panel>
      )}
    </section>
  );
}
