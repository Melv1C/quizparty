import nodeAdapter, { fromNodeUpgradeHandler } from 'crossws/adapters/node';
import { defineWebSocketHandler } from 'nitro';

import { addressOf } from './address';
import { MAX_SIZE } from './body-limit';
import { openDeck } from './deck';
import { seedDraws } from './draw';
import { Hub } from './hub';
import { createReporter } from './reports/reporter';

const CLOSING_TIME = 1000;

const {
  GITHUB_REPORT_TOKEN: token,
  GITHUB_REPORT_LABEL: label,
  PLAYED_QUESTIONS_FILE: file,
  DRAW_SEED: seed,
} = process.env;

if (seed) {
  seedDraws(seed);

  console.warn(`Not random: every draw follows DRAW_SEED=${seed}`);
}

const sendReport = createReporter({ token, label });

const hub = new Hub((report, address) => {
  void sendReport(report, address);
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

// WARNING: Nitro gives no options to its own adapter, which reads messages of up to 100 MiB
const adapter = nodeAdapter({
  serverOptions: { maxPayload: MAX_SIZE },
  hooks: {
    open(peer) {
      hub.open(connectionOf(peer));
    },
    message(peer, message) {
      hub.receive(connectionOf(peer), message.text());
    },
    error(peer) {
      peer.terminate();
    },
    close(peer) {
      hub.leave(peer.id);
    },
  },
});

export default defineWebSocketHandler(
  fromNodeUpgradeHandler(async (request, socket, head) =>
    adapter.handleUpgrade(request, socket, head),
  ),
);
