import nodeAdapter, { fromNodeUpgradeHandler } from 'crossws/adapters/node';
import { defineWebSocketHandler } from 'nitro';

import { MAX_SIZE } from './body-limit';
import { openDeck } from './deck';
import { seedDraws } from './draw';
import { cutIfFlooding } from './flood';
import { Hub } from './hub';
import { connectionOf, cutIfUnread } from './peer';
import { createReporter } from './reports/reporter';

const serverOptions = { maxPayload: MAX_SIZE, maxFragments: 16 };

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

// WARNING: Nitro gives no options to its own adapter, which reads messages of up to 100 MiB
const adapter = nodeAdapter({
  serverOptions,
  hooks: {
    open(peer) {
      hub.open(connectionOf(peer));
    },
    message(peer, message) {
      hub.receive(connectionOf(peer), message.text());
    },
    // WARNING: a ping is answered before this runs, so a flood of them must count as messages
    ping(peer) {
      hub.receive(connectionOf(peer), '');

      cutIfUnread(peer);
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
  fromNodeUpgradeHandler(async (request, socket, head) => {
    await adapter.handleUpgrade(request, socket, head);

    cutIfFlooding(socket);
  }),
);
