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
