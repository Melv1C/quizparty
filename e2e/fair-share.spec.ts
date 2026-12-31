import { once } from 'node:events';
import { connect, type Socket } from 'node:net';

import type { Page } from '@playwright/test';

import { expect, open, test } from './fixtures';

const HOST = { type: 'host', secret: null };

const openScreens = async (page: Page, count: number, hello: object = HOST) => {
  const answers = await page.evaluateHandle(
    ([total, first]) => {
      const received: unknown[] = [];

      for (let screen = 0; screen < total; screen += 1) {
        const socket = new WebSocket(`${location.origin.replace('http', 'ws')}/ws`);

        const send = (message: object) => {
          socket.send(JSON.stringify(message));
        };

        socket.addEventListener(
          'message',
          ({ data }) => {
            received.push(data);
          },
          { once: true },
        );

        socket.addEventListener('open', () => {
          send(first);

          setInterval(send, 2000, { type: 'ping' });
        });
      }

      return received;
    },
    [count, hello] as const,
  );

  await expect.poll(async () => answers.evaluate(({ length }) => length)).toBe(count);
};

test('a visitor who holds 10 games reads why they get no other', async ({ page, context }) => {
  await open(page, '/');

  await openScreens(page, 10);

  const visitor = await context.newPage();

  for (const path of ['/tv', '/creer']) {
    await open(visitor, path);

    await expect(visitor.getByRole('heading', { name: 'Trop de parties lancées' })).toBeVisible();

    await expect(visitor.getByRole('button', { name: 'Réessayer' })).toBeVisible();
  }
});

test('a visitor who tried 30 codes without a game reads why they can enter no other', async ({
  page,
  context,
}) => {
  await open(page, '/');

  await openScreens(page, 30, { type: 'enter', code: 'none', secret: null });

  const visitor = await context.newPage();

  await open(visitor, '/jouer/0000');

  await expect(visitor.getByRole('heading', { name: 'Trop de codes essayés' })).toBeVisible();
});

test('a visitor with 50 screens reads why no other connects, until one closes', async ({
  page,
  context,
}) => {
  await open(page, '/');

  await openScreens(page, 50);

  const visitor = await context.newPage();

  const refusal = visitor.getByRole('heading', { name: 'Trop d’écrans ouverts' });

  await open(visitor, '/jouer/0000');

  await expect(refusal).toBeVisible();

  await expect(visitor.getByText('Connexion perdue…')).toBeHidden();

  await page.close();

  await expect(refusal).toBeHidden();
});

test('a visitor who makes 1,000 requests in 10 seconds gets no more, and the others do', async ({
  request,
  playwright,
  baseURL,
}) => {
  const statuses: number[] = [];

  for (let batch = 0; batch < 20; batch += 1) {
    const answers = await Promise.all(
      Array.from({ length: 50 }, async () => request.get('/icon.svg')),
    );

    statuses.push(...answers.map(answer => answer.status()));
  }

  expect(new Set(statuses)).toStrictEqual(new Set([200]));

  for (const path of ['/icon.svg', '/', '/api/version']) {
    const refused = await request.get(path);

    expect(refused.status()).toBe(429);

    expect(refused.headers()).toMatchObject({ 'retry-after': '10', connection: 'close' });
  }

  const upgrade = await request.get('/', {
    headers: { Connection: 'Upgrade', Upgrade: 'websocket' },
  });

  expect(upgrade.status()).toBe(429);

  const neighbour = await playwright.request.newContext({
    baseURL,
    extraHTTPHeaders: { 'X-Forwarded-For': '198.51.100.7' },
  });

  const answer = await neighbour.get('/');

  expect(answer.status()).toBe(200);

  await neighbour.dispose();
});

test('a page answers no WebSocket, which could leave its files unread', async ({ request }) => {
  const headers = { Connection: 'Upgrade', Upgrade: 'websocket' };

  for (const path of ['/', '/sounds/lobby.mp3']) {
    const answer = await request.get(path, { headers });

    expect(answer.status()).toBe(400);

    expect(await answer.body()).toHaveLength(0);
  }
});

test('a visitor who leaves 64 MB of files unread gets no other, until they let go', async ({
  playwright,
  baseURL,
}) => {
  const { hostname, port } = new URL(String(baseURL));
  const [visitor, neighbour] = ['198.51.100.8', '198.51.100.9'];
  const path = '/sounds/lobby.mp3';
  const unread: Socket[] = [];

  const statusFor = async (address: string) => {
    const client = await playwright.request.newContext({
      baseURL,
      extraHTTPHeaders: { 'X-Forwarded-For': address },
    });

    const answer = await client.get(path);

    await client.dispose();

    return answer.status();
  };

  const leaveUnread = () => {
    const socket = connect(Number(port), hostname);
    const request = `GET ${path} HTTP/1.1\r\nHost: ${hostname}\r\nX-Forwarded-For: ${visitor}\r\n\r\n`;

    socket.pause();

    socket.write(request.repeat(5));

    unread.push(socket);
  };

  await expect
    .poll(async () => {
      for (let count = 0; count < 20; count += 1) {
        leaveUnread();
      }

      return statusFor(visitor);
    })
    .toBe(429);

  expect(await statusFor(neighbour)).toBe(200);

  for (const socket of unread) {
    socket.destroy();
  }

  await expect.poll(async () => statusFor(visitor)).toBe(200);
});

test('the server cuts a connection that asks for more without reading the answers', async ({
  baseURL,
}) => {
  const { hostname, port } = new URL(String(baseURL));
  const socket = connect(Number(port), hostname);
  const closed = Promise.allSettled([once(socket, 'close')]);
  const answers: Buffer[] = [];

  socket.on('data', (answer: Buffer) => {
    answers.push(answer);
  });

  socket.write(`GET / HTTP/1.1\r\nHost: ${hostname}\r\n\r\n`.repeat(6));

  await closed;

  expect(answers).toHaveLength(0);
});
