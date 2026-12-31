import type { Page, WebSocketRoute } from '@playwright/test';

import {
  expect,
  join,
  open,
  openPhone,
  openLobby,
  openTv,
  pathByTv,
  scoresOn,
  test,
} from './fixtures';

const loadsThree = async (page: Page, path: string) => {
  const scripts: Promise<string>[] = [];

  page.on('response', response => {
    if (response.request().resourceType() === 'script') {
      scripts.push(response.text());
    }
  });

  await page.goto(path);

  await page.getByRole('heading').first().waitFor();

  const sources = await Promise.all(scripts);

  return sources.some(source => source.includes('WebGLRenderer'));
};

test('two phones join the game on the TV, and a reload keeps the captain', async ({
  page: tv,
  browser,
}) => {
  const code = await openTv(tv);

  const players = tv.getByRole('region', { name: 'Joueurs' }).getByRole('listitem');

  await expect(tv.getByRole('img', { name: 'QR code' })).toBeVisible();

  const captain = await openPhone(browser, pathByTv(code));

  await join(captain, 'Léa');

  await expect(captain.getByText('Tu es capitaine')).toBeVisible();

  await expect(players).toHaveText([/^Léa : /u]);

  const second = await openPhone(browser, '/');

  await second.getByLabel('Le code de la partie').fill(code);

  await second.getByRole('button', { name: 'Rejoindre' }).click();

  await join(second, 'léa');

  await expect(second.getByRole('alert')).toHaveText(
    'Ce prénom est déjà pris. Choisis-en un autre.',
  );

  await join(second, 'Tom');

  await expect(second.getByRole('heading', { name: 'Bienvenue, Tom !' })).toBeVisible();

  await expect(second.getByText('Tu es capitaine')).toBeHidden();

  await expect(players).toHaveText([/^Léa : /u, /^Tom : /u]);

  await captain.reload();

  await expect(captain.getByText('Tu es capitaine')).toBeVisible();

  await expect(players).toHaveText([/^Léa : /u, /^Tom : /u]);
});

test('a phone and the TV that reload during a question find their place again', async ({
  page: tv,
  browser,
}) => {
  const { path, captain, second } = await openLobby(tv, browser);

  await captain.getByRole('button', { name: 'Lancer la partie' }).click();

  await expect(second.getByRole('timer')).toBeVisible();

  const text = (await second.getByRole('heading').textContent()) ?? '';

  await captain.getByRole('button', { name: 'Pause' }).click();

  const scores = scoresOn(tv);

  const latecomer = await openPhone(browser, path);

  await join(latecomer, 'Zoé');

  await expect(latecomer.getByText('Tu joues à la prochaine question')).toBeVisible();

  await second.goto('about:blank');

  await expect(scores).toHaveText(['Léa …', 'Tom … · déconnecté', 'Zoé arrive']);

  await second.goto(path);

  await tv.reload();

  await expect(scores).toHaveText(['Léa …', 'Tom …', 'Zoé arrive']);

  for (const screen of [tv, second]) {
    await expect(screen.getByRole('heading', { name: text })).toBeVisible();
  }
});

test('a phone that loses its connection finds its question again by itself', async ({
  page: tv,
  browser,
}) => {
  const path = pathByTv(await openTv(tv));

  const captain = await openPhone(browser, path);

  await join(captain, 'Léa');

  const sockets: WebSocketRoute[] = [];

  let isDown = false;

  const second = await openPhone(browser, path, async phone => {
    await phone.routeWebSocket('**/ws', async socket => {
      if (isDown) {
        await socket.close();

        return;
      }

      socket.connectToServer();

      sockets.push(socket);
    });
  });

  await join(second, 'Tom');

  await captain.getByRole('button', { name: 'Lancer la partie' }).click();

  await expect(second.getByRole('timer')).toBeVisible();

  await captain.getByRole('button', { name: 'Pause' }).click();

  const text = (await second.getByRole('heading').textContent()) ?? '';

  const lost = second.getByText('Connexion perdue…');

  isDown = true;

  await sockets.at(-1)?.close();

  await expect(lost).toBeVisible();

  await expect(scoresOn(tv)).toHaveText(['Léa …', 'Tom … · déconnecté']);

  isDown = false;

  await expect(lost).toBeHidden();

  await expect(scoresOn(tv)).toHaveText(['Léa …', 'Tom …']);

  await expect(second.getByRole('heading', { name: text })).toBeVisible();
});

test('a phone with an unknown code is told so, and tries it only once', async ({ page }) => {
  const connecting = page.waitForEvent('websocket');

  await open(page, '/jouer/abcd');

  await expect(page.getByText('Aucune partie n’a le code abcd.')).toBeVisible();

  const socket = await connecting;

  await expect.poll(() => socket.isClosed()).toBe(true);

  await expect(page.getByText('Connexion perdue…')).toBeHidden();
});

test('leaving a game that is over loads the site again', async ({ page }) => {
  await open(page, '/jouer/abcd');

  await page.evaluate(() => {
    document.documentElement.dataset.old = '';
  });

  await page.getByRole('link', { name: 'Taper un autre code' }).click();

  await expect(page.getByLabel('Le code de la partie')).toBeVisible();

  await expect(page.locator('html[data-old]')).toHaveCount(0);
});

test('a phone in front of the TV never loads Three.js', async ({ page: tv, browser }) => {
  const code = await openTv(tv);

  const phone = await openPhone(browser, '/');

  expect(await loadsThree(tv, '/tv')).toBe(true);

  expect(await loadsThree(phone, '/')).toBe(false);

  expect(await loadsThree(phone, pathByTv(code))).toBe(false);

  await join(phone, 'Léa');

  await expect(phone.getByText('Tu es capitaine')).toBeVisible();

  expect(await loadsThree(phone, pathByTv(code))).toBe(false);
});
