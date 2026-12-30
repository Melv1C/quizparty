import { defineWebSocketHandler } from 'nitro';

import { addressOf } from './address';
import { openDeck } from './deck';
import { Hub } from './hub';
import { createReporter } from './reports/reporter';

const CLOSING_TIME = 1000;

const {
  GITHUB_REPORT_TOKEN: token,
  GITHUB_REPORT_LABEL: label,
  PLAYED_QUESTIONS_FILE: file,
} = process.env;

const sendReport = createReporter({ token, label });

const hub = new Hub(report => {
  void sendReport(report);
}, openDeck({ file }));

interface Peer {
  id: string;
  request: Request;
  remoteAddress?: string;
  send: (text: string) => unknown;
  close: () => void;
  terminate: () => void;
}

const connectionOf = (peer: Peer) => ({
  id: peer.id,
  address: addressOf(peer.request.headers.get('x-forwarded-for'), peer.remoteAddress ?? ''),
  send: (view: unknown) => {
    peer.send(JSON.stringify(view));
  },
  close: () => {
    peer.close();

    setTimeout(() => {
      peer.terminate();
    }, CLOSING_TIME).unref();
  },
});

export default defineWebSocketHandler({
  open(peer) {
    hub.open(connectionOf(peer));
  },
  message(peer, message) {
    hub.receive(connectionOf(peer), message.text());
  },
  close(peer) {
    hub.leave(peer.id);
  },
});
