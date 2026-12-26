import { expect, join, openPhone, openTv, pathByTv, test } from './fixtures';

test('a player changes their look, and finds it again after a reload and in the next game', async ({
  page: tv,
  browser,
}) => {
  const path = pathByTv(await openTv(tv));

  const [first, second] = [await openPhone(browser, path), await openPhone(browser, path)];

  await join(first, 'Léa');

  const picks = { Couleur: 'Violet', Chapeau: 'Casque de Viking', Visage: 'Clin d’œil' };

  for (const [part, option] of Object.entries(picks)) {
    await first.getByRole('tab', { name: part }).click();

    await first.getByRole('button', { name: option }).click();
  }

  const look = Object.values(picks).join(', ');

  await expect(tv.getByRole('listitem')).toHaveText([`Léa : ${look}`]);

  await join(second, 'Tom');

  await expect(second.getByRole('button', { name: 'Violet, déjà pris' })).toBeDisabled();

  await first.reload();

  for (const [part, option] of Object.entries(picks)) {
    await first.getByRole('tab', { name: part }).click();

    await expect(first.getByRole('button', { name: option })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
  }

  const nextTv = await browser.newPage();

  await first.goto(pathByTv(await openTv(nextTv)));

  await join(first, 'Léa');

  await expect(nextTv.getByRole('listitem')).toHaveText([`Léa : ${look}`]);
});
