import { useEffect, useRef } from 'react';

import type { ServerMessage } from '@/features/game/lib/messages';
import { isAnswering } from '@/features/game/lib/steps/steps';
import { LAST_SECOND, lastPulses, vibrationBetween } from '@/features/game/lib/vibration/vibration';

const vibrate = (pattern: number[]) => {
  // WARNING: iPhones have no vibration, whatever the types say
  if ('vibrate' in navigator) {
    navigator.vibrate(pattern);
  }
};

/** Vibrate at the moments of the game when a player must look up. */
export function useVibration(message: ServerMessage | undefined) {
  const player = message?.type === 'player' ? message : undefined;
  const playerRef = useRef(player);

  useEffect(() => {
    const before = playerRef.current;

    playerRef.current = player;

    const pattern = before && player ? vibrationBetween(before, player) : null;

    if (pattern !== null) {
      vibrate(pattern);
    }

    const round = player?.round ?? null;

    if (round === null || !isAnswering(round) || round.isPaused || player?.isWaiting === true) {
      return;
    }

    const pulses = lastPulses(round.timeLeft).map(delay =>
      // oxlint-disable-next-line react-x/web-api-no-leaked-timeout -- the cleanup clears them all
      setTimeout(() => {
        vibrate(LAST_SECOND);
      }, delay),
    );

    return () => {
      for (const pulse of pulses) {
        clearTimeout(pulse);
      }
    };
  }, [player]);
}
