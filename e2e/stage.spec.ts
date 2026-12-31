import type { Page } from '@playwright/test';

import {
  answer,
  drawNothing,
  drawSlowly,
  expect,
  join,
  openPhone,
  openTv,
  pathByTv,
  scoresOn,
  skip,
  skipButton,
  test as base,
  turnOffBluff,
} from './fixtures';

const test = base.extend<
  object,
  {
    screens: Record<'tv' | 'captain' | 'second', Page>;
    slow: Record<'phone' | 'remote', Page>;
  }
>({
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
  slow: [
    async ({ browser }, use) => {
      const tv = await browser.newPage();

      await drawSlowly(tv);

      const code = await openTv(tv);

      const phone = await openPhone(browser, pathByTv(code));

      await tv.close();

      const remote = await openPhone(browser, `/jouer/${code}`, async page => {
        // WARNING: the page gives up on the 3D after about 28 slow frames: at 2 a second, a busy machine takes too long
        await drawSlowly(page, 250);

        await drawNothing(page);
      });

      await use({ phone, remote });
    },
    { scope: 'worker' },
  ],
});

test.use({ launchOptions: {} });

test.describe('the stage on the TV', () => {
  test.describe.configure({ mode: 'serial' });

  // WARNING: left open, the TV keeps drawing in 3D and starves the tests of the slow device
  test.afterAll(async ({ screens: { tv } }) => {
    await tv.close();
  });

  test('shows the lobby', async ({ screens: { tv, captain, second } }) => {
    await join(captain, 'Léa');

    await expect(captain.getByText('Tu es capitaine')).toBeVisible();

    await join(second, 'Tom');

    await captain.getByRole('button', { name: '10', exact: true }).click();

    await expect(tv.locator('canvas')).toBeVisible();
  });

  test('goes on to the reveal', async ({ screens: { tv, captain, second } }) => {
    await turnOffBluff(captain);

    await captain.getByRole('button', { name: 'Lancer la partie' }).click();

    await answer(captain);

    await answer(second);

    await expect(scoresOn(tv)).toHaveText([/points$/u, /points$/u]);
  });

  test('goes on to the ranking', async ({ screens: { tv, captain } }) => {
    await captain.getByRole('button', { name: 'Passer' }).click();

    await expect(tv.getByRole('list', { name: 'Classement' })).toBeVisible();

    await expect(tv.locator('canvas')).toBeVisible();
  });

  test('goes on to the podium', async ({ screens: { tv, captain } }) => {
    while (await skipButton(captain).isVisible()) {
      await skip(captain);
    }

    await expect(tv.getByRole('heading', { name: 'Podium' })).toBeVisible();

    await expect(tv.locator('canvas')).toBeVisible();
  });
});

test.describe('a slow device', () => {
  test.describe.configure({ mode: 'serial' });

  test('drops the 3D and plays on', async ({ slow: { phone, remote } }) => {
    await join(phone, 'Léa');

    await expect(phone.getByText('Tu es capitaine')).toBeVisible();

    await join(remote, 'Tom');

    await expect(remote.getByRole('button', { name: 'Remettre la 3D' })).toBeVisible();

    await expect(remote.getByText('La 3D ralentit ton appareil.')).toBeVisible();

    await expect(remote.getByRole('region', { name: 'Son', exact: true })).toBeVisible();

    await turnOffBluff(phone);

    await phone.getByRole('button', { name: 'Lancer la partie' }).click();

    await answer(remote);

    await expect(scoresOn(remote)).toHaveText(['Léa …', 'Tom a répondu']);

    await expect(remote.getByText(/Regarde la télé|sur la télé/u)).toHaveCount(0);
  });

  test('keeps the 3D once the player turns it back on', async ({ slow: { remote } }) => {
    const stage = remote.getByRole('region', { name: 'Scène' }).locator('canvas');

    await remote.getByRole('button', { name: 'Remettre la 3D' }).click();

    await expect(stage).toBeVisible();

    await remote.reload();

    await expect(scoresOn(remote)).toHaveText(['Léa …', 'Tom a répondu']);

    await expect(stage).toBeVisible();
  });
});
