import type { Page } from '@playwright/test';

import {
  answer,
  drawSlowly,
  expect,
  join,
  openPhone,
  openTv,
  pathByTv,
  scoresOn,
  skip,
  test as base,
} from './fixtures';

const test = base.extend<object, { screens: Record<'tv' | 'captain' | 'second', Page> }>({
  screens: [
    async ({ browser }, use) => {
      const tv = await browser.newPage();

      await drawSlowly(tv);

      const path = pathByTv(await openTv(tv));

      await use({
        tv,
        captain: await openPhone(browser, path),
        second: await openPhone(browser, path),
      });
    },
    { scope: 'worker' },
  ],
});

test.use({ launchOptions: {} });

test.describe('the stage on the TV', () => {
  test.describe.configure({ mode: 'serial' });

  test('goes from the lobby to the ranking', async ({ screens: { tv, captain, second } }) => {
    const stage = tv.locator('canvas');

    await join(captain, 'Léa');

    await expect(captain.getByText('Tu es capitaine')).toBeVisible();

    await join(second, 'Tom');

    await captain.getByRole('button', { name: '10', exact: true }).click();

    await expect(stage).toBeVisible();

    await captain.getByRole('button', { name: 'Lancer la partie' }).click();

    await answer(captain);

    await answer(second);

    await expect(scoresOn(tv)).toHaveText([/points$/u, /points$/u]);

    await captain.getByRole('button', { name: 'Passer' }).click();

    await expect(tv.getByRole('list', { name: 'Classement' })).toBeVisible();

    await expect(stage).toBeVisible();
  });

  test('goes on to the podium', async ({ screens: { tv, captain } }) => {
    const replay = captain.getByRole('button', { name: 'Rejouer' });

    while (await replay.isHidden()) {
      await skip(captain);
    }

    await expect(tv.getByRole('heading', { name: 'Podium' })).toBeVisible();

    await expect(tv.locator('canvas')).toBeVisible();
  });
});

test('a slow device drops the 3D and plays on, until the player turns it back on', async ({
  page: tv,
  browser,
}) => {
  await drawSlowly(tv);

  const code = await openTv(tv);

  const phone = await openPhone(browser, pathByTv(code));

  await join(phone, 'Léa');

  await expect(phone.getByText('Tu es capitaine')).toBeVisible();

  const remote = await openPhone(browser, `/jouer/${code}`, drawSlowly);

  await join(remote, 'Tom');

  await tv.close();

  const stage = remote.getByRole('region', { name: 'Scène' }).locator('canvas');
  const turnOn = remote.getByRole('button', { name: 'Remettre la 3D' });

  await expect(turnOn).toBeVisible();

  await expect(remote.getByText('La 3D ralentit ton appareil.')).toBeVisible();

  await expect(remote.getByRole('region', { name: 'Son', exact: true })).toBeVisible();

  await phone.getByRole('button', { name: 'Lancer la partie' }).click();

  await answer(remote);

  await expect(scoresOn(remote)).toHaveText(['Léa …', 'Tom a répondu ✓']);

  await expect(remote.getByText(/Regarde la télé|sur la télé/u)).toHaveCount(0);

  await turnOn.click();

  await expect(stage).toBeVisible();

  await remote.reload();

  await expect(scoresOn(remote)).toHaveText(['Léa …', 'Tom a répondu ✓']);

  await expect(stage).toBeVisible();
});
