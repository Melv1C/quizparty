import type { Page } from '@playwright/test';

import { expect, openLobby, scoresOn, skip, test as base } from './fixtures';

const skipToText = async (captain: Page) => {
  await expect(captain.getByRole('timer')).toBeVisible();

  while (await captain.getByLabel('Ta réponse').isHidden()) {
    await skip(captain);
  }
};

const test = base.extend<object, { screens: Record<'tv' | 'captain' | 'second', Page> }>({
  screens: [
    async ({ browser }, use) => {
      const tv = await browser.newPage();

      const { captain, second } = await openLobby(tv, browser);

      await captain.getByRole('button', { name: '25' }).click();

      await captain.getByRole('button', { name: 'Lancer la partie' }).click();

      await skipToText(captain);

      await use({ tv, captain, second });
    },
    { scope: 'worker' },
  ],
});

test('the captain accepts a refused answer', async ({ screens: { tv, captain, second } }) => {
  for (const phone of [captain, second]) {
    await phone.getByLabel('Ta réponse').fill('Aucune idée');

    await phone.getByRole('button', { name: 'Valider' }).click();
  }

  const scores = scoresOn(tv);

  const refused = /Aucune idée · \+0 · \d+ points$/u;
  const accepted = /Aucune idée · \+1[0-5]\d · \d+ points$/u;

  await expect(scores).toHaveText([refused, refused]);

  await expect(second.getByRole('button', { name: 'Accepter' })).toHaveCount(0);

  await captain.getByRole('button', { name: 'Aucune idée Accepter' }).click();

  await expect(scores).toHaveText([accepted, accepted]);

  await expect(second.getByRole('heading', { name: 'Bien joué !' })).toBeVisible();

  await expect(captain.getByRole('button', { name: 'Accepter' })).toHaveCount(0);
});
