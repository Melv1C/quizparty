import { serverMessageSchema, type ClientMessage, type ServerMessage } from './messages';

const PING_INTERVAL = 2000;
const MAX_SILENCE = 8000;

interface Handlers {
  hello: () => ClientMessage;
  onMessage: (message: ServerMessage) => void;
  onLost: () => void;
}

const openSocket = ({ hello, onMessage, onLost }: Handlers) => {
  const socket = new WebSocket(`${location.origin.replace(/^http/u, 'ws')}/ws`);
  const listeners = new AbortController();
  const { signal } = listeners;
  let heardAt = Date.now();

  const send = (message: ClientMessage) => {
    socket.send(JSON.stringify(message));
  };

  socket.addEventListener(
    'open',
    () => {
      send(hello());
    },
    { signal },
  );

  socket.addEventListener(
    'message',
    event => {
      const parsed: unknown = JSON.parse(String(event.data));
      const message = serverMessageSchema.parse(parsed);

      heardAt = Date.now();

      if (message.type !== 'pong') {
        onMessage(message);
      }
    },
    { signal },
  );

  socket.addEventListener('close', onLost, { signal });

  return {
    send,
    ping: () => {
      if (socket.readyState === WebSocket.OPEN) {
        send({ type: 'ping' });
      }
    },
    // WARNING: a phone that slept or changed network can keep a dead socket that never closes
    isDead: () => socket.readyState === WebSocket.CLOSED || Date.now() - heardAt > MAX_SILENCE,
    close: () => {
      listeners.abort();

      socket.close();
    },
  };
};

/** Stay connected to the server until `close()`, and say `hello()` first on each new connection. */
export function keepConnected(handlers: Handlers) {
  let socket = openSocket(handlers);

  const check = () => {
    if (!socket.isDead()) {
      socket.ping();

      return;
    }

    handlers.onLost();

    socket.close();

    socket = openSocket(handlers);
  };

  const checking = setInterval(check, PING_INTERVAL);
  const wakeUps = new AbortController();

  document.addEventListener('visibilitychange', check, { signal: wakeUps.signal });

  globalThis.addEventListener('online', check, { signal: wakeUps.signal });

  return {
    send: (message: ClientMessage) => {
      socket.send(message);
    },
    close: () => {
      clearInterval(checking);

      wakeUps.abort();

      socket.close();
    },
  };
}
