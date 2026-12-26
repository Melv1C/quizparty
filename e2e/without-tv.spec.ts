import type { Page } from '@playwright/test';

import { answer, expect, join, openPhone, scoresOn, test } from './fixtures';

const expectNoTv = async (...pages: Page[]) => {
  for (const page of pages) {
    await expect(page.getByText(/télé/iu)).toHaveCount(0);
  }
};

test('a group creates, plays, stops and restarts a game without a TV', async ({ browser }) => {
  const captain = await openPhone(browser, '/');

  await captain.getByRole('link', { name: 'Créer une partie' }).click();

  await expect(captain).toHaveURL(/\/jouer\/\d{4}$/u);

  const code = captain.url().slice(-4);

  await join(captain, 'Léa');

  await expect(captain.getByText('Tu es capitaine')).toBeVisible();

  const second = await openPhone(browser, '/');

  await second.getByLabel('Le code de la partie').fill(code);

  await second.getByRole('button', { name: 'Rejoindre' }).click();

  await expect(second.getByRole('button', { name: 'À distance' })).toHaveAttribute(
    'aria-pressed',
    'true',
  );

  await expectNoTv(second);

  await join(second, 'Tom');

  for (const player of [captain, second]) {
    await expect(player.getByText(code)).toBeVisible();

    await expect(player.getByRole('region', { name: 'Son', exact: true })).toBeVisible();
  }

  await expectNoTv(captain, second);

  const start = captain.getByRole('button', { name: 'Lancer la partie' });
  const timer = second.getByRole('timer');

  await start.click();

  await expect(timer).toBeVisible();

  await answer(second);

  await expect(scoresOn(captain)).toHaveText(['Léa …', 'Tom a répondu ✓']);

  await expect(second.getByRole('button', { name: 'Arrêter' })).toHaveCount(0);

  await captain.getByRole('button', { name: 'Arrêter' }).click();

  await expect(timer).toBeVisible();

  await captain.getByRole('button', { name: 'Oui, arrêter' }).click();

  await expect(second.getByRole('heading', { name: 'Bienvenue, Tom !' })).toBeVisible();

  await start.click();

  await expect(timer).toBeVisible();

  await expectNoTv(captain, second);
});
