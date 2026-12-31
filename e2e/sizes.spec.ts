import { once } from 'node:events';
import { request as openRequest, type IncomingMessage } from 'node:http';
import type { Socket } from 'node:net';
import { Readable, type Writable } from 'node:stream';
import { finished } from 'node:stream/promises';
import { setTimeout as wait } from 'node:timers/promises';

import { expect, test } from './fixtures';

const CHUNK = 1024;
const LIMIT = 16 * CHUNK;
const HUGE = 64 * CHUNK * CHUNK;

const sendUntil = async <Answer>(target: Writable, size: number, answered: Promise<Answer>) => {
  let sent = 0;

  const cut = function* cut() {
    while (sent < size) {
      const length = Math.min(CHUNK, size - sent);

      sent += length;

      yield Buffer.alloc(length);
    }
  };

  const bytes = Readable.from(cut());

  bytes.pipe(target);

  const answer = await answered;

  bytes.destroy();

  target.destroy();

  return { answer, isReadToTheEnd: sent === size };
};

const sendBody = async (
  url: string,
  { method, size, isAnnounced }: { method: string; size: number; isAnnounced: boolean },
) => {
  const request = openRequest(url, {
    method,
    headers: isAnnounced ? { 'Content-Length': size } : { 'Transfer-Encoding': 'chunked' },
  });

  const answered = once(request, 'response') as Promise<[IncomingMessage]>;

  const { answer, isReadToTheEnd } = await sendUntil(request, size, answered);

  return { status: answer[0].statusCode, isReadToTheEnd };
};

const upgrade = async (origin: string) => {
  const request = openRequest(`${origin}/ws`, {
    headers: {
      Connection: 'Upgrade',
      Upgrade: 'websocket',
      'Sec-WebSocket-Version': '13',
      'Sec-WebSocket-Key': Buffer.alloc(16).toString('base64'),
    },
  });

  request.end();

  const [, socket] = (await once(request, 'upgrade')) as [IncomingMessage, Socket];

  return socket.resume();
};

const headOfMessage = (size: number) => {
  const [finalText, maskedLongSize, mask] = [129, 255, 0];
  const head = Buffer.alloc(14, mask);

  head.set([finalText, maskedLongSize]);

  head.writeBigUInt64BE(BigInt(size), 2);

  return head;
};

for (const path of ['/', '/icon.svg']) {
  for (const method of ['GET', 'POST']) {
    test(`the server refuses a ${method} on ${path} whose body is over 16 kB, before its end`, async ({
      baseURL,
    }) => {
      const url = `${baseURL}${path}`;

      for (const isAnnounced of [true, false]) {
        const huge = await sendBody(url, { method, size: HUGE, isAnnounced });

        const over = await sendBody(url, { method, size: LIMIT + 1, isAnnounced });

        const allowed = await sendBody(url, { method, size: LIMIT, isAnnounced });

        expect(huge).toStrictEqual({ status: 413, isReadToTheEnd: false });

        expect(over.status).toBe(413);

        expect(allowed.status).not.toBe(413);
      }
    });
  }
}

test('the server closes a connection whose message is over 16 kB', async ({ baseURL }) => {
  const answerTo = async (size: number) => {
    const socket = new WebSocket(`${String(baseURL).replace('http', 'ws')}/ws`);

    await once(socket, 'open');

    socket.send(' '.repeat(size));

    socket.send(JSON.stringify({ type: 'ping' }));

    const [event] = (await Promise.race([once(socket, 'message'), once(socket, 'close')])) as [
      Event,
    ];

    socket.close();

    return event.type;
  };

  expect(await answerTo(LIMIT)).toBe('message');

  expect(await answerTo(LIMIT + 1)).toBe('close');
});

test('the server does not read a huge message to its end', async ({ baseURL }) => {
  const socket = await upgrade(String(baseURL));

  socket.write(headOfMessage(HUGE));

  const { isReadToTheEnd } = await sendUntil(socket, HUGE, Promise.allSettled([finished(socket)]));

  expect(isReadToTheEnd).toBe(false);
});

test('the server closes a connection that floods it with pings, or with frames that ask for no answer', async ({
  baseURL,
}) => {
  const [finalPing, finalPong, maskedEmpty] = [137, 138, 128];

  for (const { opcode, allowed } of [
    { opcode: finalPing, allowed: 100 },
    { opcode: finalPong, allowed: 40_000 },
  ]) {
    const socket = await upgrade(String(baseURL));

    const closed = Promise.allSettled([finished(socket)]);
    const frame = Buffer.from([opcode, maskedEmpty, 0, 0, 0, 0]);

    socket.write(Buffer.alloc(allowed * frame.length, frame));

    expect(await Promise.race([closed, wait(500, 'open')])).toBe('open');

    socket.write(Buffer.alloc(allowed * frame.length, frame));

    await closed;
  }
});

test('the server closes a connection that cuts a message into many fragments', async ({
  baseURL,
}) => {
  const socket = await upgrade(String(baseURL));

  const closed = Promise.allSettled([finished(socket)]);
  const [firstText, following, maskedEmpty] = [1, 0, 128];

  socket.write(Buffer.from([firstText, maskedEmpty, 0, 0, 0, 0]));

  socket.write(Buffer.alloc(20 * 6, Buffer.from([following, maskedEmpty, 0, 0, 0, 0])));

  await closed;

  expect(socket.destroyed).toBe(true);
});
