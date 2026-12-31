import { describe, expect, it, vi } from 'vite-plus/test';

import { connectionOf, cutIfUnread, MAX_UNREAD } from './peer';

const openPeer = () => {
  const peer = {
    id: 'peer',
    request: new Request('http://localhost/ws'),
    remoteAddress: '192.0.2.1',
    bufferedAmount: 0,
    send: vi.fn<(text: string) => void>(),
    close: vi.fn<() => void>(),
    terminate: vi.fn<() => void>(),
  };

  return { peer, connection: connectionOf(peer) };
};

describe('the connection of a screen', () => {
  it('stays open while the screen reads slowly, and is cut once too much waits for it', () => {
    const { peer, connection } = openPeer();

    peer.bufferedAmount = MAX_UNREAD;

    connection.send({ type: 'pong' });

    expect(peer.send).toHaveBeenCalledExactlyOnceWith('{"type":"pong"}');
    expect(peer.terminate).not.toHaveBeenCalled();

    peer.bufferedAmount = MAX_UNREAD + 1;

    connection.send({ type: 'pong' });

    expect(peer.terminate).toHaveBeenCalledExactlyOnceWith();
  });

  it('is also cut when only the answers to its pings wait for it', () => {
    const { peer } = openPeer();

    peer.bufferedAmount = MAX_UNREAD + 1;

    cutIfUnread(peer);

    expect(peer.terminate).toHaveBeenCalledExactlyOnceWith();
  });
});
