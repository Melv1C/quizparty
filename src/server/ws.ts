import { defineWebSocketHandler } from 'nitro';

import { Hub } from './hub';

const hub = new Hub();

export default defineWebSocketHandler({
  message(peer, message) {
    const send = (view: unknown) => {
      peer.send(JSON.stringify(view));
    };

    const close = () => {
      peer.terminate();
    };

    hub.receive({ id: peer.id, send, close }, message.text());
  },
  close(peer) {
    hub.leave(peer.id);
  },
});
