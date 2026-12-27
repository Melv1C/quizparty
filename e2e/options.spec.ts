import { expect, join, openPhone, openTv, pathByTv, skip, test } from './fixtures';

test('the captain picks a pace, and finds it again on the podium', async ({
  page: tv,
  browser,
}) => {
  const path = pathByTv(await openTv(tv));

  const [captain, second] = [await openPhone(browser, path), await openPhone(browser, path)];

  await join(captain, 'Léa');

  await expect(captain.getByText('Tu es capitaine')).toBeVisible();

  await join(second, 'Tom');

  await expect(second.getByRole('heading', { name: 'Bienvenue, Tom !' })).toBeVisible();

  const options = captain.getByRole('button', { name: 'Options avancées' });
  const pace = captain.getByRole('group', { name: 'Temps de réponse' });
  const relaxed = pace.getByRole('button', { name: 'Détendu' });

  await expect(second.getByRole('button', { name: 'Options avancées' })).toHaveCount(0);

  await expect(options).toHaveText('Options avancées');

  await expect(pace).toBeHidden();

  await options.click();

  await relaxed.click();

  await expect(relaxed).toHaveAttribute('aria-pressed', 'true');

  await options.click();

  await expect(options).toHaveText('Options avancées Détendu');

  await captain.getByRole('button', { name: '10', exact: true }).click();

  await captain.getByRole('button', { name: 'Lancer la partie' }).click();

  await expect(captain.getByRole('timer')).toBeVisible();

  for (let question = 1; question <= 10; question += 1) {
    await skip(captain);
  }

  await captain.getByRole('button', { name: 'Rejouer' }).click();

  await expect(options).toHaveText('Options avancées Détendu');

  await options.click();

  await expect(relaxed).toHaveAttribute('aria-pressed', 'true');
});
