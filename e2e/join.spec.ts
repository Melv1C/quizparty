import type { Browser, Page } from '@playwright/test';

import { expect, open, test } from './fixtures';

const openTv = async (page: Page) => {
  await open(page, '/tv');

  const code = page.getByText(/^\d{4}$/u);

  await expect(code).toBeVisible();

  return (await code.textContent()) ?? '';
};

const openPhone = async (browser: Browser, path: string) => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });

  const phone = await context.newPage();

  await open(phone, path);

  return phone;
};

const join = async (phone: Page, name: string) => {
  await phone.getByLabel('Ton prénom').fill(name);

  await phone.getByRole('button', { name: 'Rejoindre la partie' }).click();
};

const loadsThree = async (page: Page, path: string) => {
  const scripts: Promise<string>[] = [];

  page.on('response', response => {
    if (response.request().resourceType() === 'script') {
      scripts.push(response.text());
    }
  });

  await page.goto(path);

  await page.getByRole('main').waitFor();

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

  const captain = await openPhone(browser, `/jouer/${code}`);

  await join(captain, 'Léa');

  await expect(captain.getByText('Tu es capitaine')).toBeVisible();

  await expect(players).toHaveText(['Léa']);

  const second = await openPhone(browser, '/');

  await second.getByLabel('Le code affiché sur la télé').fill(code);

  await second.getByRole('button', { name: 'Rejoindre' }).click();

  await join(second, 'léa');

  await expect(second.getByRole('alert')).toHaveText(
    'Ce prénom est déjà pris. Choisis-en un autre.',
  );

  await join(second, 'Tom');

  await expect(second.getByRole('heading', { name: 'Bienvenue, Tom !' })).toBeVisible();

  await expect(second.getByText('Tu es capitaine')).toBeHidden();

  await expect(players).toHaveText(['Léa', 'Tom']);

  await captain.reload();

  await expect(captain.getByText('Tu es capitaine')).toBeVisible();

  await expect(players).toHaveText(['Léa', 'Tom']);
});

test('a phone with an unknown code is told so', async ({ page }) => {
  await open(page, '/jouer/abcd');

  await expect(page.getByText('Aucune partie n’a le code abcd.')).toBeVisible();
});

test('only the TV page loads Three.js', async ({ page: tv, browser }) => {
  const code = await openTv(tv);

  const phone = await openPhone(browser, '/');

  expect(await loadsThree(tv, '/tv')).toBe(true);

  expect(await loadsThree(phone, '/')).toBe(false);

  expect(await loadsThree(phone, `/jouer/${code}`)).toBe(false);
});
