import type { Browser, Page } from '@playwright/test';

import { expect, join, openPhone, openTv, pathByTv, skip, test } from './fixtures';

const openLobby = async (tv: Page, browser: Browser) => {
  const path = pathByTv(await openTv(tv));

  const [captain, second] = [await openPhone(browser, path), await openPhone(browser, path)];

  await join(captain, 'Léa');

  await expect(captain.getByText('Tu es capitaine')).toBeVisible();

  await join(second, 'Tom');

  await expect(second.getByRole('heading', { name: 'Bienvenue, Tom !' })).toBeVisible();

  return { captain, second, options: captain.getByRole('button', { name: 'Options avancées' }) };
};

test('the captain picks a difficulty and a pace, and finds them again on the podium', async ({
  page: tv,
  browser,
}) => {
  const { captain, second, options } = await openLobby(tv, browser);

  const pace = captain.getByRole('group', { name: 'Temps de réponse' });
  const relaxed = pace.getByRole('button', { name: 'Détendu' });
  const hard = captain.getByRole('button', { name: 'Difficile' });

  await expect(second.getByRole('button', { name: 'Options avancées' })).toHaveCount(0);

  await expect(options).toHaveText('Options avancées');

  await expect(pace).toBeHidden();

  await options.click();

  await relaxed.click();

  await hard.click();

  await expect(hard).toHaveAttribute('aria-pressed', 'true');

  await expect(relaxed).toHaveAttribute('aria-pressed', 'true');

  await options.click();

  await expect(options).toHaveText('Options avancées Difficile · Détendu');

  await captain.getByRole('button', { name: '10', exact: true }).click();

  await captain.getByRole('button', { name: 'Lancer la partie' }).click();

  await expect(captain.getByRole('timer')).toBeVisible();

  for (let question = 1; question <= 10; question += 1) {
    await skip(captain);
  }

  await captain.getByRole('button', { name: 'Rejouer' }).click();

  await expect(options).toHaveText('Options avancées Difficile · Détendu');

  await options.click();

  await expect(relaxed).toHaveAttribute('aria-pressed', 'true');

  await expect(hard).toHaveAttribute('aria-pressed', 'true');
});

test('the captain only starts a game that the themes and the types can fill', async ({
  page: tv,
  browser,
}) => {
  const { captain, options } = await openLobby(tv, browser);

  const turn = async (name: string) => {
    await captain.getByRole('button', { name, exact: true }).click();
  };

  const start = captain.getByRole('button', { name: 'Lancer la partie' });

  await turn('25');

  await options.click();

  await turn('Tout enlever');

  await expect(start).toBeDisabled();

  await expect(start).toContainText('Ajoute un thème ou un type');

  await turn('Cinéma');

  await expect(start).toContainText('25 questions');

  await turn('Nombre');

  await turn('Texte');

  await expect(captain.getByRole('button', { name: 'Choix', exact: true })).toBeDisabled();

  await expect(captain.getByRole('button', { name: '25', exact: true })).toBeDisabled();

  await expect(start).toContainText(/1[05] questions/u);

  await options.click();

  await expect(options).toHaveText('Options avancées 1 thème · sans Nombre ni Texte');

  await start.click();

  await expect(captain.getByRole('timer')).toBeVisible();

  await expect(captain.getByRole('heading')).toBeVisible();
});
