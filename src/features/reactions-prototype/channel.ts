// PROTOTYPE, throwaway. How the frames of the prototype talk: no server.
import { useEffect, useRef, useState } from 'react';

import type { Signal } from './fake-game';

export const useChannel = (name: string, onSignal: (signal: Signal) => void) => {
  const handlerRef = useRef(onSignal);
  const channelRef = useRef<BroadcastChannel>(null);

  useEffect(() => {
    handlerRef.current = onSignal;
  });

  useEffect(() => {
    const channel = new BroadcastChannel(name);

    channel.addEventListener('message', event => {
      handlerRef.current(event.data as Signal);
    });

    channelRef.current = channel;

    return () => {
      channel.close();
    };
  }, [name]);

  const [send] = useState(() => (signal: Signal) => {
    channelRef.current?.postMessage(signal);
  });

  return send;
};

/** The arrows flip the variants, wherever the focus is. */
export const useArrows = (onFlip: (by: number) => void) => {
  const handlerRef = useRef(onFlip);

  useEffect(() => {
    handlerRef.current = onFlip;
  });

  useEffect(() => {
    const listen = ({ key }: KeyboardEvent) => {
      if (key === 'ArrowLeft' || key === 'ArrowRight') {
        handlerRef.current(key === 'ArrowLeft' ? -1 : 1);
      }
    };

    addEventListener('keydown', listen);

    return () => {
      removeEventListener('keydown', listen);
    };
  }, []);
};
