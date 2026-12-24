import type { Page } from '@playwright/test';

export { expect, test } from '@playwright/test';

/** Open `path` and wait until React has hydrated the page: input before it is lost. */
export const open = async (page: Page, path: string) => {
  await page.goto(path);

  await page.locator('html[data-hydrated]').waitFor({ state: 'attached' });
};
