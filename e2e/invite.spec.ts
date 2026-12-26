import type { Page } from '@playwright/test';

import { expect, join, openPhone, openTv, pathByTv, test } from './fixtures';

// WARNING: headless Chromium refuses what a click allows elsewhere
test.use({ permissions: ['clipboard-write'] });

const pasteFrom = async (page: Page) => {
  const notes = await page.context().newPage();

  await notes.setContent('<textarea></textarea>');

  await notes.getByRole('textbox').press('ControlOrMeta+V');

  const text = await notes.getByRole('textbox').inputValue();

  await notes.close();

  return text;
};

test('friends join from the link of a player, and from the link of the TV during the game', async ({
  page: tv,
  browser,
}) => {
  const code = await openTv(tv);

  await tv.getByRole('button', { name: 'Copier le lien d’invitation' }).click();

  await expect(tv.getByText('Lien copié !')).toBeVisible();

  const linkOfTv = await pasteFrom(tv);

  const captain = await openPhone(browser, pathByTv(code));

  await join(captain, 'Léa');

  await captain.getByRole('button', { name: 'Inviter' }).click();

  await expect(captain.getByText('Lien copié !')).toBeVisible();

  const friend = await openPhone(browser, await pasteFrom(captain));

  const remote = { name: 'À distance', pressed: true };

  await expect(friend.getByRole('button', remote)).toBeVisible();

  await join(friend, 'Tom');

  await expect(friend.getByRole('button', { name: 'Inviter' })).toBeVisible();

  await captain.getByRole('button', { name: 'Lancer la partie' }).click();

  await expect(friend.getByRole('timer')).toBeVisible();

  const latecomer = await openPhone(browser, linkOfTv);

  await expect(latecomer.getByRole('button', remote)).toBeVisible();

  await join(latecomer, 'Zoé');

  await expect(latecomer.getByText('Tu joues à la prochaine question')).toBeVisible();
});
