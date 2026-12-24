import { useCallback, useEffect, useRef, useState } from 'react';

import { keepConnected } from './connection';
import type { ClientMessage, ServerMessage } from './messages';

/** Connect this screen to the server, and say `hello()` first, each time the connection comes back. */
export function useGameSocket(hello: () => ClientMessage) {
  const connectionRef = useRef<ReturnType<typeof keepConnected>>(null);
  const helloRef = useRef(hello);
  const [message, setMessage] = useState<ServerMessage>();
  const [isLost, setIsLost] = useState(false);

  useEffect(() => {
    const connection = keepConnected({
      hello: () => helloRef.current(),
      onMessage: received => {
        setMessage(received);

        setIsLost(false);
      },
      onLost: () => {
        setIsLost(true);
      },
    });

    connectionRef.current = connection;

    return () => {
      connection.close();
    };
  }, []);

  const send = useCallback((reply: ClientMessage) => {
    connectionRef.current?.send(reply);
  }, []);

  return { message, isLost, send };
}
