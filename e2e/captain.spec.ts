import { expect, join, openPhone, openTv, pathByTv, scoresOn, test } from './fixtures';

test('the captain pauses the game, skips a question and kicks a player', async ({
  page: tv,
  browser,
}) => {
  const path = pathByTv(await openTv(tv));

  const [captain, second, stranger] = [
    await openPhone(browser, path),
    await openPhone(browser, path),
    await openPhone(browser, path),
  ];

  await join(captain, 'Léa');

  await expect(captain.getByText('Tu es capitaine')).toBeVisible();

  await join(second, 'Tom');

  await join(stranger, 'Max');

  await expect(stranger.getByRole('heading', { name: 'Bienvenue, Max !' })).toBeVisible();

  const volcano = captain.getByRole('button', { name: 'Volcan' });

  await volcano.click();

  await expect(volcano).toHaveAttribute('aria-pressed', 'true');

  await expect(captain.getByRole('group', { name: 'Monde : Volcan' })).toBeVisible();

  await captain.getByRole('button', { name: 'Lancer la partie' }).click();

  const question = second.getByRole('heading');
  const answer = second.getByRole('group').getByRole('button').first();

  await expect(second.getByRole('timer')).toBeVisible();

  const text = (await question.textContent()) ?? '';

  await captain.getByRole('button', { name: 'Pause' }).click();

  for (const screen of [tv, captain, second]) {
    await expect(screen.getByRole('status').filter({ hasText: /^Pause/u })).toBeVisible();
  }

  await expect(answer).toBeDisabled();

  await expect(captain.getByRole('heading', { name: text })).toBeVisible();

  await expect(second.getByRole('navigation')).toHaveCount(0);

  await captain.getByRole('button', { name: 'Reprendre' }).click();

  await expect(answer).toBeEnabled();

  await captain.getByRole('button', { name: 'Joueurs' }).click();

  await captain.getByRole('button', { name: 'Retirer Max' }).click();

  const scores = scoresOn(tv);

  await expect(scores).toHaveCount(3);

  await captain.getByRole('button', { name: 'Oui, retirer' }).click();

  await expect(scores).toHaveText([/^Léa/u, /^Tom/u]);

  await stranger.reload();

  await expect(
    stranger.getByRole('heading', { name: 'Tu ne fais plus partie du jeu' }),
  ).toBeVisible();

  await captain.getByRole('button', { name: 'Passer' }).click();

  await expect(question).not.toHaveText(text);

  await expect(second.getByRole('timer')).toBeVisible();
});
