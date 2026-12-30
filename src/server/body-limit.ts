import type { IncomingHttpHeaders } from 'node:http';
import type { Readable } from 'node:stream';
import { setTimeout as wait } from 'node:timers/promises';

import { definePlugin } from 'nitro';
import type { H3Event } from 'nitro/h3';

/** The longest message or request body that the server reads, in bytes. */
export const MAX_SIZE = 16 * 1024;

const LINGER_TIME = 1000;

const REFUSAL = Buffer.from('Content Too Large');

const readBody = async (request: Readable & { headers: IncomingHttpHeaders }) => {
  if (Number(request.headers['content-length'] ?? 0) > MAX_SIZE) {
    return null;
  }

  const chunks: Buffer[] = [];
  let size = 0;

  for await (const chunk of request.iterator({ destroyOnReturn: false }) as AsyncIterable<Buffer>) {
    chunks.push(chunk);

    size += chunk.length;

    if (size > MAX_SIZE) {
      return null;
    }
  }

  return Buffer.concat(chunks);
};

const refuse = () => {
  // WARNING: once the answer ends, Node reads the rest of the body, and closing at once can lose the answer
  const body = new ReadableStream({
    start: async controller => {
      controller.enqueue(REFUSAL);

      await wait(LINGER_TIME);

      controller.close();
    },
  });

  return new Response(body, {
    status: 413,
    headers: { 'Content-Length': String(REFUSAL.length), Connection: 'close' },
  });
};

// WARNING: a middleware would run too late: Nitro serves the static files before it
export default definePlugin(app => {
  const { fetch } = app;

  app.fetch = async (request: H3Event['req']) => {
    const { req: incoming, res: answer } = request.runtime?.node ?? {};
    const { 'content-length': length, 'transfer-encoding': encoding } = incoming?.headers ?? {};
    const hasBody = length !== undefined || encoding !== undefined;

    // WARNING: a WebSocket upgrade has no answer, and Node never ends its body
    if (incoming === undefined || answer === undefined || !hasBody) {
      return fetch(request);
    }

    try {
      const rawBody = await readBody(incoming);

      if (rawBody === null) {
        return refuse();
      }

      // WARNING: the server looks here for a body that was already read
      Object.assign(incoming, { rawBody });
    } catch {
      return new Response(null, { status: 400 });
    }

    return fetch(request);
  };
});
