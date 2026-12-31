import { useCallback, useEffect, useRef, useState } from 'react';

import type { ClientMessage, ServerMessage } from '@/features/game/lib/messages';
import { keepConnected } from '@/features/game/lib/socket/connection';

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

        // WARNING: a phone that kept trying the code of a game that is gone would use up the tries of its home
        if (received.type === 'unknown-game') {
          connection.close();
        }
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

  const isTurnedAway = message?.type === 'turned-away';

  return { message, isLost: isLost && !isTurnedAway, send };
}
