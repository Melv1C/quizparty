import { defineWebSocketHandler } from 'nitro';

import { Hub } from './hub';
import { createReporter } from './reports/reporter';

const { GITHUB_REPORT_TOKEN: token, GITHUB_REPORT_LABEL: label } = process.env;

const sendReport = createReporter({ token, label });

const hub = new Hub(report => {
  void sendReport(report);
});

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
