import type { Duplex } from 'node:stream';

const MAX_BYTES = 256 * 1024;
const PERIOD = 10_000;

/** Cut a WebSocket that sends too many bytes, those that the server never counts as messages included. */
export const cutIfFlooding = (socket: Duplex) => {
  if (socket.destroyed) {
    return;
  }

  let received = 0;

  const forgetting = setInterval(() => {
    received = 0;
  }, PERIOD).unref();

  socket.on('data', (chunk: Buffer) => {
    received += chunk.length;

    if (received > MAX_BYTES) {
      socket.destroy();
    }
  });

  socket.once('close', () => {
    clearInterval(forgetting);
  });
};
