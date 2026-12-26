import { Volume2, VolumeX } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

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
export function GameSound({ view, screen }: { view: HeardView; screen: SoundScreen }) {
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
    <section aria-label="Son" className="flex items-center gap-3">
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
        <>
          <input
            type="range"
            aria-label="Volume"
            min={0}
            max={1}
            step={0.05}
            value={volume}
            className={cn('w-32', screen === 'tv' ? 'accent-primary' : 'accent-foreground')}
            onChange={event => {
              change({ volume: event.target.valueAsNumber, isMuted: false });
            }}
          />
          <Button
            size="icon"
            variant="outline"
            aria-label="Couper le son"
            aria-pressed={isMuted}
            onClick={() => {
              change({ isMuted: !isMuted });
            }}
          >
            {isMuted ? <VolumeX aria-hidden /> : <Volume2 aria-hidden />}
          </Button>
        </>
      )}
    </section>
  );
}
