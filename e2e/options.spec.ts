import type { Page } from '@playwright/test';

import { expect, openLobby, skip, test } from './fixtures';

const optionsOf = (captain: Page) => captain.getByRole('button', { name: 'Options avancées' });

test('the captain picks a difficulty and a pace, and finds them again on the podium', async ({
  page: tv,
  browser,
}) => {
  const { captain, second } = await openLobby(tv, browser);

  const options = optionsOf(captain);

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
  const { captain } = await openLobby(tv, browser);

  const options = optionsOf(captain);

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

  await turn('Choix');

  await turn('Texte');

  await turn('Bluff');

  await expect(captain.getByRole('button', { name: 'Nombre', exact: true })).toBeDisabled();

  await expect(captain.getByRole('button', { name: '25', exact: true })).toBeDisabled();

  await expect(start).toContainText(/1[05] questions/u);

  await options.click();

  await expect(options).toHaveText('Options avancées sans Choix ni Texte ni Bluff · 1 thème');

  await start.click();

  await expect(captain.getByRole('timer')).toBeVisible();

  await expect(captain.getByRole('heading')).toBeVisible();
});
