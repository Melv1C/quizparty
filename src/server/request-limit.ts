import { definePlugin } from 'nitro';
import type { H3Event } from 'nitro/h3';

import { addressOf } from './address';
import { Allowance, REQUESTS } from './allowance';

const requests = new Allowance(REQUESTS);

// WARNING: a middleware would run too late: Nitro serves the static files before it
export default definePlugin(app => {
  const { fetch } = app;

  app.fetch = async (request: H3Event['req']) => {
    const { req: incoming, res: answer } = request.runtime?.node ?? {};

    // WARNING: a WebSocket upgrade has no answer: the hub counts the connections
    if (incoming === undefined || answer === undefined) {
      return fetch(request);
    }

    const address = addressOf(
      request.headers.get('x-forwarded-for'),
      incoming.socket.remoteAddress ?? '',
    );

    return requests.spend(address)
      ? fetch(request)
      : new Response('Too Many Requests', {
          status: 429,
          headers: { 'Retry-After': String(REQUESTS.period / 1000) },
        });
  };
});
