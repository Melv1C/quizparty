import type { EventEmitter } from 'node:events';
import type { Socket } from 'node:net';

import { definePlugin } from 'nitro';
import type { H3Event } from 'nitro/h3';

import { addressOf } from './address';
import { Allowance, REQUESTS } from './allowance';
import { Unfinished } from './unfinished';

const MAX_UNFINISHED = 64 * 1024 * 1024;

const MAX_AT_ONCE = 5;

const SOCKET_PATH = '/ws';

const SIZE_BEFORE_ANSWER = 64 * 1024;

const requests = new Allowance(REQUESTS);
const unfinished = new Unfinished(MAX_UNFINISHED);
const atOnce = new WeakMap<Socket, number>();

const refuse = () =>
  new Response('Too Many Requests', {
    status: 429,
    headers: { 'Retry-After': String(REQUESTS.period / 1000), Connection: 'close' },
  });

const cutIfCrowded = (socket: Socket, outgoing: EventEmitter) => {
  const count = (atOnce.get(socket) ?? 0) + 1;

  atOnce.set(socket, count);

  outgoing.once('close', () => {
    atOnce.set(socket, (atOnce.get(socket) ?? 1) - 1);
  });

  if (count > MAX_AT_ONCE) {
    socket.destroy();
  }

  return socket.destroyed;
};

const holdUntil = (ends: EventEmitter[], address: string) => {
  if (!unfinished.hold(address, SIZE_BEFORE_ANSWER)) {
    return null;
  }

  let held = SIZE_BEFORE_ANSWER;
  let isOver = false;

  const release = () => {
    for (const end of ends) {
      end.off('close', release);
    }

    isOver = true;

    unfinished.giveBack(address, held);
  };

  for (const end of ends) {
    end.once('close', release);
  }

  return {
    growTo: (size: number) => {
      const more = Math.max(size - held, 0);

      if (isOver || more === 0) {
        return true;
      }

      if (!unfinished.hold(address, more)) {
        return false;
      }

      held += more;

      return true;
    },
  };
};

// WARNING: a middleware would run too late: Nitro serves the static files before it
export default definePlugin(app => {
  const { fetch } = app;

  app.fetch = async (request: H3Event['req']) => {
    const { req: incoming, res: outgoing } = request.runtime?.node ?? {};

    if (incoming === undefined) {
      return fetch(request);
    }

    // WARNING: the answers that wait behind another on their connection would fill the memory
    if (outgoing !== undefined && cutIfCrowded(incoming.socket, outgoing)) {
      return new Response(null);
    }

    const address = addressOf(
      request.headers.get('x-forwarded-for'),
      incoming.socket.remoteAddress ?? '',
    );

    if (!requests.spend(address)) {
      return refuse();
    }

    if (outgoing === undefined) {
      // WARNING: the server writes the answer to an upgrade in one go, however slowly the visitor reads it
      return new URL(request.url).pathname === SOCKET_PATH
        ? fetch(request)
        : new Response(null, { status: 400 });
    }

    const memory = holdUntil([outgoing, incoming.socket], address);

    if (memory === null) {
      return refuse();
    }

    // WARNING: Nitro reads a whole file before it tells its size, so many at once would fill the memory
    return unfinished.inTurn(address, async () => {
      const answer = await fetch(request);

      if (memory.growTo(Number(answer.headers.get('content-length') ?? 0))) {
        return answer;
      }

      await answer.body?.cancel();

      return refuse();
    });
  };
});
