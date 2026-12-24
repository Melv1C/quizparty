import type { Page } from '@playwright/test';

import { expect, join, openPhone, openTv, test as base } from './fixtures';

const skipToText = async (captain: Page) => {
  const question = captain.getByRole('heading');

  await expect(captain.getByRole('timer')).toBeVisible();

  while (await captain.getByLabel('Ta réponse').isHidden()) {
    const text = (await question.textContent()) ?? '';

    // WARNING: the server ignores a skip that comes too soon after another
    await expect(async () => {
      await captain.getByRole('button', { name: 'Passer' }).click();

      await expect(question).not.toHaveText(text, { timeout: 500 });
    }).toPass();
  }
};

const test = base.extend<object, { screens: Record<'tv' | 'captain' | 'second', Page> }>({
  screens: [
    async ({ browser }, use) => {
      const tv = await browser.newPage();

      const path = `/jouer/${await openTv(tv)}`;

      const [captain, second] = [await openPhone(browser, path), await openPhone(browser, path)];

      await join(captain, 'Léa');

      await expect(captain.getByText('Tu es capitaine')).toBeVisible();

      await join(second, 'Tom');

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

  const scores = tv.getByRole('list', { name: 'Scores' }).getByRole('listitem');

  const refused = /Aucune idée · \+0$/u;
  const accepted = /Aucune idée · \+1[0-5]\d$/u;

  await expect(scores).toHaveText([refused, refused], { timeout: 10_000 });

  await expect(second.getByRole('button', { name: 'Accepter' })).toHaveCount(0);

  await captain.getByRole('button', { name: 'Aucune idée Accepter' }).click();

  await expect(scores).toHaveText([accepted, accepted]);

  await expect(second.getByRole('heading', { name: 'Bien joué !' })).toBeVisible();

  await expect(captain.getByRole('button', { name: 'Accepter' })).toHaveCount(0);
});
