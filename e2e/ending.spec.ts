import { expect, join, openPhone, openTv, pathByTv, scoresOn, test } from './fixtures';

test('the laptop stops a game, the captain starts another one, then leaves it', async ({
  page: tv,
  browser,
}) => {
  const code = await openTv(tv);

  const path = pathByTv(code);

  const [captain, second] = [await openPhone(browser, path), await openPhone(browser, path)];

  await join(captain, 'Léa');

  await expect(captain.getByText('Tu es capitaine')).toBeVisible();

  await join(second, 'Tom');

  await expect(second.getByRole('heading', { name: 'Bienvenue, Tom !' })).toBeVisible();

  await captain.getByRole('button', { name: 'Lancer la partie' }).click();

  await expect(second.getByRole('timer')).toBeVisible();

  await tv.getByRole('button', { name: 'Arrêter la partie' }).click();

  await expect(tv.getByRole('timer')).toBeVisible();

  await tv.getByRole('button', { name: 'Oui, arrêter' }).click();

  await expect(tv.getByRole('region', { name: 'Rejoindre la partie' })).toBeVisible();

  await expect(second.getByRole('heading', { name: 'Bienvenue, Tom !' })).toBeVisible();

  await captain.getByRole('button', { name: 'Lancer la partie' }).click();

  await expect(second.getByRole('timer')).toBeVisible();

  await expect(scoresOn(tv)).toHaveText([/^Léa/u, /^Tom/u]);

  await captain.getByRole('button', { name: 'Quitter' }).click();

  await captain.getByRole('button', { name: 'Oui, quitter' }).click();

  await expect(captain.getByRole('heading', { name: 'Tu as quitté la partie' })).toBeVisible();

  await expect(scoresOn(tv)).toHaveText([/^Tom/u]);

  await expect(second.getByRole('button', { name: 'Pause' })).toBeVisible();

  await captain.getByRole('link', { name: 'Rejoindre une partie' }).click();

  await expect(captain.getByLabel('Le code de la partie')).toBeVisible();

  await captain.locator('html[data-hydrated]').waitFor({ state: 'attached' });

  await captain.getByLabel('Le code de la partie').fill(code);

  await captain.getByRole('button', { name: 'Rejoindre' }).click();

  await join(captain, 'Léa');

  await expect(captain.getByRole('heading', { name: 'Bienvenue, Léa !' })).toBeVisible();

  await expect(scoresOn(tv)).toHaveText([/^Tom/u, /^Léa/u]);
});
