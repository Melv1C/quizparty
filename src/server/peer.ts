import type { ServerMessage } from '@/features/game/lib/messages';

import { addressOf } from './address';

const CLOSING_TIME = 1000;

/** How much a screen can leave unread, in bytes. */
export const MAX_UNREAD = 256 * 1024;

interface Peer {
  id: string;
  request: Request;
  remoteAddress?: string;
  /** How many bytes it has left to read */
  bufferedAmount: number;
  send: (text: string) => unknown;
  close: () => void;
  terminate: () => void;
}

/** Cut a screen off when it leaves too much unread. */
export const cutIfUnread = (peer: Pick<Peer, 'bufferedAmount' | 'terminate'>) => {
  if (peer.bufferedAmount > MAX_UNREAD) {
    peer.terminate();
  }
};

export const connectionOf = (peer: Peer) => ({
  id: peer.id,
  address: addressOf(peer.request.headers.get('x-forwarded-for'), peer.remoteAddress ?? ''),
  send: (view: ServerMessage) => {
    peer.send(JSON.stringify(view));

    cutIfUnread(peer);
  },
  close: () => {
    peer.close();

    setTimeout(() => {
      peer.terminate();
    }, CLOSING_TIME).unref();
  },
});
