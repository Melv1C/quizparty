import { randomInt } from 'node:crypto';

import { expect, test as base, type Browser, type Page } from '@playwright/test';

export { expect } from '@playwright/test';

const VIOLATION = 'Content-Security-Policy violation:';

const violations: string[] = [];

/**
 * Each test is a visitor with an address of its own, which the proxy tells the server in production.
 * It fails when a page that `open` opened breaks the Content-Security-Policy.
 */
export const test = base.extend<{ policy: undefined }>({
  // WARNING: with a single address, the suite would soon hold more games than a visitor can
  extraHTTPHeaders: async ({ extraHTTPHeaders }, provide) => {
    const address = Array.from({ length: 3 }, () => randomInt(2 ** 8)).join('.');

    await provide({ ...extraHTTPHeaders, 'X-Forwarded-For': `10.${address}` });
  },
  policy: [
    // oxlint-disable-next-line eslint/no-empty-pattern -- Playwright requires a destructured first argument
    async ({}, provide) => {
      await provide(undefined);

      expect(violations.splice(0)).toStrictEqual([]);
    },
    { auto: true },
  ],
});

const watchPolicy = async (page: Page) => {
  page.on('console', message => {
    if (message.text().startsWith(VIOLATION)) {
      violations.push(message.text());
    }
  });

  // WARNING: the console says nothing of a refused `eval` that the page catches
  await page.addInitScript(prefix => {
    document.addEventListener('securitypolicyviolation', event => {
      console.error(prefix, event.effectiveDirective, event.blockedURI, event.sourceFile);
    });
  }, VIOLATION);
};

/** Open `path` and wait until React has hydrated the page: input before it is lost. */
export const open = async (page: Page, path: string) => {
  await watchPolicy(page);

  await page.goto(path);

  await page.locator('html[data-hydrated]').waitFor({ state: 'attached' });
};

/** Draw a frame on `page` every `wait` milliseconds at most. */
export const drawSlowly = async (page: Page, wait = 500) => {
  // WARNING: without a graphics chip, the 3D takes every core: at full speed it starves the machine
  await page.addInitScript(delay => {
    const draw = globalThis.requestAnimationFrame;
    const timers = new Map<number, ReturnType<typeof setTimeout>>();

    let last = 0;

    globalThis.requestAnimationFrame = step => {
      last += 1;

      const id = last;

      timers.set(
        id,
        setTimeout(() => {
          timers.delete(id);

          draw(step);
        }, delay),
      );

      return id;
    };

    // WARNING: the browser's own would take these ids for its frames, and cancel the ones that Playwright waits for
    globalThis.cancelAnimationFrame = id => {
      clearTimeout(timers.get(id));

      timers.delete(id);
    };
  }, wait);
};

/** Leave the 3D of `page` blank, so that only the wait of `drawSlowly` sets its pace, whatever the machine. */
export const drawNothing = async (page: Page) => {
  await page.addInitScript(() => {
    const { prototype } = globalThis.WebGL2RenderingContext;

    for (const call of [
      'drawArrays',
      'drawArraysInstanced',
      'drawElements',
      'drawElementsInstanced',
    ] as const) {
      // oxlint-disable-next-line eslint/no-empty-function -- drawing nothing is the point
      prototype[call] = () => {};
    }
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

export const join = async (phone: Page, name: string) => {
  await phone.getByLabel('Ton prénom').fill(name);

  await phone.getByRole('button', { name: 'Rejoindre la partie' }).click();
};

/** The TV with the captain Léa and Tom in its lobby. */
export const openLobby = async (tv: Page, browser: Browser) => {
  const code = await openTv(tv);

  const path = pathByTv(code);

  const [captain, second] = [await openPhone(browser, path), await openPhone(browser, path)];

  await join(captain, 'Léa');

  await expect(captain.getByText('Tu es capitaine')).toBeVisible();

  await join(second, 'Tom');

  await expect(second.getByRole('heading', { name: 'Bienvenue, Tom !' })).toBeVisible();

  return { code, path, captain, second };
};

/** For a test that answers the first question whatever its type: `answer` and `readQuestion` know no bluff. */
export const turnOffBluff = async (captain: Page) => {
  const options = captain.getByRole('button', { name: 'Options avancées' });

  await options.click();

  await captain.getByRole('button', { name: 'Bluff', exact: true }).click();

  await options.click();

  await expect(options).toHaveText('Options avancées sans Bluff');
};

/** What the captain skips a step with, or goes on from the ranking with. */
export const skipButton = (captain: Page) =>
  captain.getByRole('button', { name: /^(?:Passer|Prochaine question|Dernière question)$/u });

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
