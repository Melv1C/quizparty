import { expect, open, test } from './fixtures';

test('the home page shows the name of the game', async ({ page }) => {
  await open(page, '/');

  await expect(page.getByRole('heading', { name: 'Dernier Mot' })).toBeVisible();
});
