import type { Browser, Page } from '@playwright/test';

import {
  answer,
  expect,
  join,
  openPhone,
  openTv,
  pathByTv,
  scoresOn,
  test as base,
} from './fixtures';

const NEXT_STEP = { timeout: 20_000 };

const expectStage = async (page: Page) => {
  await expect(page.getByRole('region', { name: 'Scène' }).locator('canvas')).toBeVisible();
};

const test = base.extend<object, { screens: { tv: Page; phone: Page; remote: Page } }>({
  screens: [
    async ({ browser }, use) => {
      const tv = await browser.newPage();

      const code = await openTv(tv);

      const phone = await openPhone(browser, pathByTv(code));

      await use({ tv, phone, remote: await openPhone(browser, `/jouer/${code}`) });
    },
    { scope: 'worker' },
  ],
});

const startMixedGame = async (tv: Page, browser: Browser) => {
  const code = await openTv(tv);

  const phone = await openPhone(browser, pathByTv(code));

  await join(phone, 'Léa');

  await expect(phone.getByText('Tu es capitaine')).toBeVisible();

  const remote = await openPhone(browser, `/jouer/${code}`);

  await join(remote, 'Tom');

  const start = phone.getByRole('button', { name: 'Lancer la partie' });

  await expect(start).toBeEnabled();

  await tv.close();

  return { phone, remote, start };
};

test('a player switches place in the middle of a question, and keeps their answer', async ({
  page: tv,
  browser,
}) => {
  const { remote, start } = await startMixedGame(tv, browser);

  await start.click();

  await answer(remote);

  await expect(scoresOn(remote)).toHaveText(['Léa …', 'Tom a répondu ✓']);

  await remote.getByRole('button', { name: 'Je suis devant la télé' }).click();

  await expect(scoresOn(remote)).toHaveCount(0);

  await expect(remote.locator('canvas')).toHaveCount(0);

  await expect(remote.getByRole('timer')).toBeVisible();

  await remote.getByRole('button', { name: 'Je suis à distance' }).click();

  await expectStage(remote);

  await expect(scoresOn(remote)).toHaveText(['Léa …', 'Tom a répondu ✓']);
});

test('a slow device drops the 3D and plays on, until the player turns it back on', async ({
  page: tv,
  browser,
}) => {
  const { remote, start } = await startMixedGame(tv, browser);

  const turnOn = remote.getByRole('button', { name: 'Remettre la 3D' });

  await expect(turnOn).toBeVisible(NEXT_STEP);

  await expect(remote.getByText('La 3D ralentit ton appareil.')).toBeVisible();

  await expect(remote.getByRole('region', { name: 'Son', exact: true })).toBeVisible();

  await start.click();

  await answer(remote);

  await expect(scoresOn(remote)).toHaveText(['Léa …', 'Tom a répondu ✓']);

  await expect(remote.getByText(/Regarde la télé|sur la télé/u)).toHaveCount(0);

  await turnOn.click();

  await expectStage(remote);

  await remote.reload();

  await expect(scoresOn(remote)).toHaveText(['Léa …', 'Tom a répondu ✓']);

  await expectStage(remote);
});

test.describe('a remote player, with a TV and a phone in front of it', () => {
  test.describe.configure({ mode: 'serial' });

  test('plays a question next to the stage', async ({ screens: { tv, phone, remote } }) => {
    await expect(phone.getByRole('button', { name: 'Devant la télé' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );

    await join(phone, 'Léa');

    await expect(phone.getByText('Tu es capitaine')).toBeVisible();

    await expect(remote.getByRole('button', { name: 'À distance' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );

    await join(remote, 'Tom');

    await expect(remote.getByRole('heading', { name: 'Bienvenue, Tom !' })).toBeVisible();

    await expectStage(remote);

    await expect(remote.getByRole('button', { name: 'Active le son' })).toBeVisible();

    await phone.getByRole('button', { name: 'Lancer la partie' }).click();

    await expect(phone.getByRole('timer')).toBeVisible();

    const text = (await phone.getByRole('heading').textContent()) ?? '';

    await answer(phone);

    await expect(remote.getByRole('heading', { name: text })).toBeVisible();

    for (const screen of [tv, remote]) {
      await expect(scoresOn(screen)).toHaveText(['Léa a répondu ✓', 'Tom …']);
    }

    await answer(remote);
  });

  test('sees the reveal', async ({ screens: { tv, phone, remote } }) => {
    await expect(phone.getByRole('heading', { name: 'Regarde la télé !' })).toBeVisible();

    await expect(
      remote.getByText(/^(?:Tout le monde court|Les réponses sortent)\.$/u),
    ).toBeVisible();

    await expect(scoresOn(remote)).toHaveText(
      [/^Léa.* · \+\d+ · /u, /^Tom.* · \+\d+ · /u],
      NEXT_STEP,
    );

    await expect(scoresOn(tv)).toHaveText(await scoresOn(remote).allTextContents());

    await expect(remote.getByText(/Regarde la télé|sur la télé/u)).toHaveCount(0);
  });

  test('reacts with the player in front of the TV', async ({ screens: { tv, phone, remote } }) => {
    const dance = phone.getByRole('button', { name: 'Danser' });
    const line = remote.getByRole('region', { name: 'Répliques' }).getByRole('button').first();

    await dance.click({ trial: true });

    await line.click({ trial: true });

    const text = (await line.textContent()) ?? '';

    const expectReactions = [tv, remote].map(async screen =>
      expect(screen.getByRole('list', { name: 'Réactions' }).getByRole('listitem')).toHaveText([
        'Léa danse',
        `Tom : « ${text} »`,
      ]),
    );

    await Promise.all([
      ...expectReactions,
      expect(dance).toHaveAttribute('aria-pressed', 'true'),
      dance.click(),
      line.click(),
    ]);

    await expect(dance).toBeEnabled();
  });

  test('sees the ranking', async ({ screens: { phone, remote } }) => {
    await expect(remote.getByRole('list', { name: 'Classement' })).toContainText('Tom', NEXT_STEP);

    await expect(phone.locator('canvas')).toHaveCount(0);

    await expect(phone.getByRole('region', { name: 'Son', exact: true })).toHaveCount(0);
  });
});
