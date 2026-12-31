import type { Page } from '@playwright/test';

import { expect, openTv, test } from './fixtures';

const keepLocks = () => {
  const { wakeLock } = navigator;
  const request = wakeLock.request.bind(wakeLock);
  const locks: WakeLockSentinel[] = [];

  wakeLock.request = async type => {
    const lock = await request(type);

    locks.push(lock);

    return lock;
  };

  Object.assign(globalThis, { locks });
};

const countHeldLocks = async (page: Page) =>
  page.evaluate(() => {
    const locks = Reflect.get(globalThis, 'locks') as WakeLockSentinel[];

    return locks.filter(lock => !lock.released).length;
  });

// WARNING: headless Chromium never hides a page, so this does what a browser does when it hides one, then shows it
const hideAndShow = async (page: Page) =>
  page.evaluate(async () => {
    const locks = Reflect.get(globalThis, 'locks') as WakeLockSentinel[];

    await Promise.all(locks.map(async lock => lock.release()));

    document.dispatchEvent(new Event('visibilitychange'));
  });

test('the TV keeps its screen on, also after its page was hidden', async ({
  page: tv,
  context,
}) => {
  await context.grantPermissions(['screen-wake-lock']);

  await tv.addInitScript(keepLocks);

  await openTv(tv);

  await expect.poll(async () => countHeldLocks(tv)).toBe(1);

  await hideAndShow(tv);

  await expect.poll(async () => countHeldLocks(tv)).toBe(1);
});
