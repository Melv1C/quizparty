import { Volume2, VolumeX } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

import { Button } from '@/components/ui/button';
import { cuesBetween, musicOf, type TvView } from '@/features/sound/lib/cues';
import { openPlayer } from '@/features/sound/lib/player';
import {
  keepSoundSettings,
  readSoundSettings,
  type SoundSettings,
} from '@/features/sound/lib/sound-settings';

/** The music and the effects of the TV, and the buttons that control them. */
export function TvSound({ view }: { view: TvView }) {
  const playerRef = useRef<ReturnType<typeof openPlayer>>(null);
  const viewRef = useRef(view);
  const [isBlocked, setIsBlocked] = useState(false);
  const [settings, setSettings] = useState(readSoundSettings);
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

    viewRef.current = view;
  }, [view]);

  const change = (changed: Partial<SoundSettings>) => {
    const next = { ...settings, ...changed };

    playerRef.current?.unblock();

    setSettings(next);

    keepSoundSettings(next);
  };

  return (
    <section aria-label="Son" className="absolute top-4 right-4 z-20 flex items-center gap-3">
      {isBlocked && !isMuted ? (
        <Button
          size="tv"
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
            className="w-32 accent-primary"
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
