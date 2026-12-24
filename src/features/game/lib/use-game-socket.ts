import { useCallback, useEffect, useRef, useState } from 'react';

import { serverMessageSchema, type ClientMessage, type ServerMessage } from './messages';

/** Connect this screen to the server, and say `hello()` first. */
export function useGameSocket(hello: () => ClientMessage) {
  const socketRef = useRef<WebSocket>(null);
  const helloRef = useRef(hello);
  const [message, setMessage] = useState<ServerMessage>();
  const [isLost, setIsLost] = useState(false);

  useEffect(() => {
    const socket = new WebSocket(`${location.origin.replace(/^http/u, 'ws')}/ws`);
    const listeners = new AbortController();
    const { signal } = listeners;

    socketRef.current = socket;

    socket.addEventListener(
      'open',
      () => {
        socket.send(JSON.stringify(helloRef.current()));
      },
      { signal },
    );

    socket.addEventListener(
      'message',
      event => {
        const received: unknown = JSON.parse(String(event.data));

        setMessage(serverMessageSchema.parse(received));
      },
      { signal },
    );

    socket.addEventListener(
      'close',
      () => {
        setIsLost(true);
      },
      { signal },
    );

    return () => {
      listeners.abort();

      socket.close();
    };
  }, []);

  const send = useCallback((reply: ClientMessage) => {
    socketRef.current?.send(JSON.stringify(reply));
  }, []);

  return { message, isLost, send };
}
