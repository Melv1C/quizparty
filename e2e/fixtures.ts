import { expect, type Browser, type Page } from '@playwright/test';

export { expect, test } from '@playwright/test';

/** Open `path` and wait until React has hydrated the page: input before it is lost. */
export const open = async (page: Page, path: string) => {
  await page.goto(path);

  await page.locator('html[data-hydrated]').waitFor({ state: 'attached' });
};

/** Draw 2 frames a second on `page`. */
export const drawSlowly = async (page: Page) => {
  // WARNING: without a graphics chip, the 3D takes every core: at full speed it starves the machine
  await page.addInitScript(() => {
    const draw = globalThis.requestAnimationFrame;

    globalThis.requestAnimationFrame = step =>
      Number(
        setTimeout(() => {
          draw(step);
        }, 500),
      );
  });
};

const blockSound = () => {
  globalThis.AudioContext = class extends AudioContext {
    public constructor() {
      super();

      void this.suspend();
    }
  };
};

/** Open the TV page and read the code of its game. */
export const openTv = async (page: Page) => {
  // WARNING: the browser takes the calls of Playwright for clicks, so it would allow the sound at once
  await page.addInitScript(blockSound);

  await open(page, '/tv');

  const code = page.getByText(/^\d{4}$/u);

  await expect(code).toBeVisible();

  return (await code.textContent()) ?? '';
};

/** Where the QR code of the TV leads: the player is in front of it. */
export const pathByTv = (code: string) => `/jouer/${code}?ecran=tele`;

/** Open `path` on a phone of its own, after `setUp`. */
export const openPhone = async (
  browser: Browser,
  path: string,
  setUp?: (phone: Page) => Promise<void>,
) => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });

  const phone = await context.newPage();

  await setUp?.(phone);

  await phone.addInitScript(blockSound);

  await open(phone, path);

  return phone;
};

/** Join the game as `name`. */
export const join = async (phone: Page, name: string) => {
  await phone.getByLabel('Ton prénom').fill(name);

  await phone.getByRole('button', { name: 'Rejoindre la partie' }).click();
};

/** What the captain skips a step with, or goes on from the ranking with. */
export const skipButton = (captain: Page) =>
  captain.getByRole('button', { name: /^(?:Passer|Prochaine question|Dernière question)$/u });

/** Skip what the captain sees, or go on from the ranking. */
export const skip = async (captain: Page) => {
  const title = captain.getByRole('heading');

  const text = (await title.textContent()) ?? '';

  // WARNING: the server ignores a skip that comes too soon after another
  await expect(async () => {
    await skipButton(captain).click();

    await expect(title).not.toHaveText(text, { timeout: 500 });
  }).toPass();
};

/** What the TV says about each player during a question and its reveal. */
export const scoresOn = (tv: Page) =>
  tv.getByRole('list', { name: 'Scores' }).getByRole('listitem');

/** Send any answer to the question on this page. */
export const answer = async (page: Page) => {
  const number = page.getByLabel('Ton nombre');
  const text = page.getByLabel('Ta réponse');

  await expect(page.getByRole('timer')).toBeVisible();

  if (await number.isVisible()) {
    await number.fill('12');
  } else if (await text.isVisible()) {
    await text.fill('Bonjour');
  } else {
    await page.getByRole('group').getByRole('button').first().click();

    return;
  }

  await page.getByRole('button', { name: 'Valider' }).click();
};
