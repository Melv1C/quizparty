import { expect, join, openPhone, openTv, pathByTv, scoresOn, test } from './fixtures';

test('two players trap each other with a bluff, from the options to the points', async ({
  page: tv,
  browser,
}) => {
  const path = pathByTv(await openTv(tv));

  const [captain, second] = [await openPhone(browser, path), await openPhone(browser, path)];

  await join(captain, 'Léa');

  const options = captain.getByRole('button', { name: 'Options avancées' });

  await expect(options).toHaveText('Options avancées');

  await join(second, 'Tom');

  await options.click();

  for (const type of ['Bluff', 'Choix', 'Nombre', 'Texte']) {
    await captain.getByRole('button', { name: type, exact: true }).click();
  }

  await expect(captain.getByRole('button', { name: 'Bluff', exact: true })).toBeDisabled();

  await options.click();

  await expect(options).toHaveText('Options avancées avec Bluff · sans Choix ni Nombre ni Texte');

  await captain.getByRole('button', { name: 'Lancer la partie' }).click();

  const write = async (phone: typeof captain, lie: string) => {
    await phone.getByLabel('Ton mensonge').fill(lie);

    await phone.getByRole('button', { name: 'Piéger les autres' }).click();
  };

  await write(captain, 'Le Zébulon');

  await expect(captain.getByText('Ton mensonge : Le Zébulon')).toBeVisible();

  await expect(captain.getByText('Ton piège est posé !')).toBeVisible();

  await write(second, 'zebulon');

  await expect(second.getByRole('alert')).toHaveText('Déjà pris !');

  await write(second, 'Un Farfadet');

  await expect(tv.getByRole('list', { name: 'Propositions' }).getByRole('listitem')).toHaveCount(4);

  await expect(captain.getByRole('button', { name: 'ZEBULON Ton mensonge' })).toBeDisabled();

  await second.getByRole('button', { name: 'ZEBULON' }).click();

  await captain.getByRole('button', { name: 'FARFADET' }).click();

  await expect(captain.getByRole('heading', { name: 'Raté !' })).toBeVisible();

  await expect(captain.getByText('Tu as piégé 1 joueur !', { exact: true })).toBeVisible();

  await expect(tv.getByText('ZEBULON par Léa')).toBeVisible();

  await expect(scoresOn(tv)).toHaveText([
    /FARFADET · \+25 · 25 points$/u,
    /ZEBULON · \+25 · 25 points$/u,
  ]);
});
