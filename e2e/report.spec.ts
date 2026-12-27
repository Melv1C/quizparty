import { answer, expect, join, openPhone, openTv, pathByTv, skip, test } from './fixtures';
import { readQuestion } from './questions';

test('a player reports the question once they know its answer', async ({ page: tv, browser }) => {
  const path = pathByTv(await openTv(tv));

  const [captain, second] = [await openPhone(browser, path), await openPhone(browser, path)];

  await join(captain, 'Léa');

  await expect(captain.getByText('Tu es capitaine')).toBeVisible();

  await join(second, 'Tom');

  await captain.getByRole('button', { name: 'Lancer la partie' }).click();

  const { text, rightWording } = await readQuestion(second);

  const reportButton = second.getByRole('button', { name: 'Signaler la question' });

  await expect(reportButton).toHaveCount(0);

  await answer(captain);

  await answer(second);

  await reportButton.click();

  const report = second.getByRole('region', { name: 'Signaler la question' });

  await expect(report).toContainText(text);

  await expect(report).toContainText(rightWording);

  await report.getByRole('button', { name: 'Annuler' }).click();

  await reportButton.click();

  await report.getByRole('button', { name: 'Mal formulée' }).click();

  await expect(second.getByText('Merci, c’est signalé !')).toBeVisible();

  await expect(reportButton).toHaveCount(0);

  await expect(captain.getByRole('button', { name: 'Signaler la question' })).toBeVisible();

  await expect(captain.getByRole('button', { name: 'Prochaine question' })).toBeVisible();

  await skip(captain);

  await expect(second.getByRole('timer')).toBeVisible();

  await expect(second.getByText('Merci, c’est signalé !')).toHaveCount(0);
});
