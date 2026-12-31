import { PassThrough } from 'node:stream';

import { describe, expect, it, vi } from 'vite-plus/test';

import { cutIfFlooding } from './flood';

const HALF = Buffer.alloc(128 * 1024);

describe('a connection that sends a lot', () => {
  it('is cut past 256 kB in 10 seconds, not when it takes longer', () => {
    vi.useFakeTimers();

    const socket = new PassThrough();

    cutIfFlooding(socket);

    for (let period = 0; period < 3; period += 1) {
      socket.emit('data', HALF);

      socket.emit('data', HALF);

      vi.advanceTimersByTime(10_000);
    }

    expect(socket.destroyed).toBe(false);

    socket.emit('data', HALF);

    socket.emit('data', HALF);

    socket.emit('data', Buffer.alloc(1));

    expect(socket.destroyed).toBe(true);
  });
});
