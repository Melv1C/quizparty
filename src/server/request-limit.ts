import { definePlugin } from 'nitro';
import type { H3Event } from 'nitro/h3';

import { addressOf } from './address';
import { Allowance, REQUESTS } from './allowance';

const requests = new Allowance(REQUESTS);

// WARNING: a middleware would run too late: Nitro serves the static files before it
export default definePlugin(app => {
  const { fetch } = app;

  app.fetch = async (request: H3Event['req']) => {
    const incoming = request.runtime?.node?.req;

    if (incoming === undefined) {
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
