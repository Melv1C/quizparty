import type { Browser, Page } from '@playwright/test';

import { expect, join, openPhone, openTv, pathByTv, scoresOn, test } from './fixtures';

const NEXT_STEP = { timeout: 20_000 };

const expectStage = async (page: Page) => {
  await expect(page.getByRole('region', { name: 'Scène' }).locator('canvas')).toBeVisible();
};

const answer = async (page: Page) => {
  const number = page.getByLabel('Ton nombre');
  const text = page.getByLabel('Ta réponse');

  await expect(page.getByRole('timer')).toBeVisible();

  if (await number.isVisible()) {
    await number.fill('12');
  } else if (await text.isVisible()) {
    await text.fill('Bonjour');
  } else {
    await page.getByRole('group').getByRole('button').first().click();

    return;
  }

  await page.getByRole('button', { name: 'Valider' }).click();
};

test('a remote player plays a question next to the stage, with a TV and a phone in front of it', async ({
  page: tv,
  browser,
}) => {
  const code = await openTv(tv);

  const phone = await openPhone(browser, pathByTv(code));

  await expect(phone.getByRole('button', { name: 'Devant la télé' })).toHaveAttribute(
    'aria-pressed',
    'true',
  );

  await join(phone, 'Léa');

  await expect(phone.getByText('Tu es capitaine')).toBeVisible();

  const remote = await openPhone(browser, `/jouer/${code}`);

  await expect(remote.getByRole('button', { name: 'À distance' })).toHaveAttribute(
    'aria-pressed',
    'true',
  );

  await join(remote, 'Tom');

  await expect(remote.getByRole('heading', { name: 'Bienvenue, Tom !' })).toBeVisible();

  await expectStage(remote);

  await expect(remote.getByRole('button', { name: 'Active le son' })).toBeVisible();

  await phone.getByRole('button', { name: 'Lancer la partie' }).click();

  await expect(phone.getByRole('timer')).toBeVisible();

  const text = (await phone.getByRole('heading').textContent()) ?? '';

  await expect(remote.getByRole('heading', { name: text })).toBeVisible();

  await answer(remote);

  for (const screen of [tv, remote]) {
    await expect(scoresOn(screen)).toHaveText(['Léa …', 'Tom a répondu ✓']);
  }

  await remote.reload();

  await expect(scoresOn(remote)).toHaveText(['Léa …', 'Tom a répondu ✓']);

  await answer(phone);

  await expect(phone.getByRole('heading', { name: 'Regarde la télé !' })).toBeVisible();

  await expect(remote.getByText(/^(?:Tout le monde court|Les réponses sortent)\.$/u)).toBeVisible();

  await expect(scoresOn(remote)).toHaveText(
    [/^Léa.* · \+\d+ · /u, /^Tom.* · \+\d+ · /u],
    NEXT_STEP,
  );

  await expect(scoresOn(tv)).toHaveText(await scoresOn(remote).allTextContents());

  await expect(remote.getByText(/Regarde la télé|sur la télé/u)).toHaveCount(0);

  await expect(remote.getByRole('list', { name: 'Classement' })).toContainText('Tom', NEXT_STEP);

  await expect(phone.locator('canvas')).toHaveCount(0);

  await expect(phone.getByRole('region', { name: 'Son', exact: true })).toHaveCount(0);
});

const startMixedGame = async (tv: Page, browser: Browser) => {
  const code = await openTv(tv);

  const phone = await openPhone(browser, pathByTv(code));

  await join(phone, 'Léa');

  await expect(phone.getByText('Tu es capitaine')).toBeVisible();

  const remote = await openPhone(browser, `/jouer/${code}`);

  await join(remote, 'Tom');

  const start = phone.getByRole('button', { name: 'Lancer la partie' });

  await expect(start).toBeEnabled();

  return { phone, remote, start };
};

test('a player switches place in the middle of a question, and keeps their answer', async ({
  page: tv,
  browser,
}) => {
  const { remote, start } = await startMixedGame(tv, browser);

  await start.click();

  await answer(remote);

  await expect(scoresOn(remote)).toHaveText(['Léa …', 'Tom a répondu ✓']);

  await remote.getByRole('button', { name: 'Je suis devant la télé' }).click();

  await expect(scoresOn(remote)).toHaveCount(0);

  await expect(remote.locator('canvas')).toHaveCount(0);

  await expect(remote.getByRole('timer')).toBeVisible();

  await remote.getByRole('button', { name: 'Je suis à distance' }).click();

  await expectStage(remote);

  await expect(scoresOn(remote)).toHaveText(['Léa …', 'Tom a répondu ✓']);
});

test('a slow device drops the 3D and plays on, until the player turns it back on', async ({
  page: tv,
  browser,
}) => {
  const { remote, start } = await startMixedGame(tv, browser);

  const turnOn = remote.getByRole('button', { name: 'Remettre la 3D' });

  await expect(turnOn).toBeVisible(NEXT_STEP);

  await expect(remote.getByText('La 3D est trop lente sur ton appareil.')).toBeVisible();

  await expect(remote.getByRole('region', { name: 'Son', exact: true })).toBeVisible();

  await start.click();

  await answer(remote);

  await expect(scoresOn(remote)).toHaveText(['Léa …', 'Tom a répondu ✓']);

  await expect(remote.getByText(/Regarde la télé|sur la télé/u)).toHaveCount(0);

  await turnOn.click();

  await expectStage(remote);

  await remote.reload();

  await expectStage(remote);
});
