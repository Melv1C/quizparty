import type { Page } from '@playwright/test';

import { answer, expect, join, openPhone, scoresOn, test as base, turnOffBluff } from './fixtures';

const expectNoTv = async (...pages: Page[]) => {
  for (const page of pages) {
    await expect(page.getByText(/télé/iu)).toHaveCount(0);
  }
};

const test = base.extend<object, { screens: Record<'captain' | 'second', Page> }>({
  screens: [
    async ({ browser }, use) => {
      await use({ captain: await openPhone(browser, '/'), second: await openPhone(browser, '/') });
    },
    { scope: 'worker' },
  ],
});

test.describe('a group without a TV', () => {
  test.describe.configure({ mode: 'serial' });

  test('creates a game and joins it', async ({ screens: { captain, second } }) => {
    await captain.getByRole('link', { name: 'Jouer sans télé' }).click();

    await expect(captain).toHaveURL(/\/jouer\/\d{4}$/u);

    const code = captain.url().slice(-4);

    await join(captain, 'Léa');

    await expect(captain.getByText('Tu es capitaine')).toBeVisible();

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
  });

  test('plays, stops and restarts the game', async ({ screens: { captain, second } }) => {
    const start = captain.getByRole('button', { name: 'Lancer la partie' });
    const timer = second.getByRole('timer');

    await turnOffBluff(captain);

    await start.click();

    await expect(timer).toBeVisible();

    await answer(second);

    await expect(scoresOn(captain)).toHaveText(['Léa …', 'Tom a répondu']);

    await expect(second.getByRole('button', { name: 'Arrêter' })).toHaveCount(0);

    await captain.getByRole('button', { name: 'Arrêter' }).click();

    await expect(timer).toBeVisible();

    await captain.getByRole('button', { name: 'Oui, arrêter' }).click();

    await expect(second.getByRole('heading', { name: 'Bienvenue, Tom !' })).toBeVisible();

    await start.click();

    await expect(timer).toBeVisible();

    await expectNoTv(captain, second);
  });
});
