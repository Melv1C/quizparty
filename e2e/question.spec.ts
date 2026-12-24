import type { Page } from '@playwright/test';

import { QUESTIONS } from '@/server/questions';

import { expect, join, openPhone, openTv, test } from './fixtures';

const readQuestion = async (phone: Page) => {
  await expect(phone.getByRole('timer')).toBeVisible();

  const text = await phone.getByRole('heading').textContent();

  const question = QUESTIONS.find(other => other.text === text)!;

  return {
    text: question.text,
    right: question.choices[question.rightChoice],
    wrong: question.choices[(question.rightChoice + 1) % 4],
  };
};

const choose = async (phone: Page, choice: string) => {
  const button = phone.getByRole('button', { name: choice });

  await button.click();

  await expect(button).toHaveAttribute('aria-pressed', 'true');
};

test('two phones play a question, then the captain asks another one', async ({
  page: tv,
  browser,
}) => {
  const path = `/jouer/${await openTv(tv)}`;

  const [captain, second] = [await openPhone(browser, path), await openPhone(browser, path)];

  const scores = tv.getByRole('list', { name: 'Scores' }).getByRole('listitem');

  await join(captain, 'Léa');

  const start = captain.getByRole('button', { name: 'Lancer la partie' });

  await expect(start).toBeDisabled();

  await join(second, 'Tom');

  await expect(second.getByRole('heading', { name: 'Bienvenue' })).toBeVisible();

  await expect(second.getByRole('button')).toHaveCount(0);

  await start.click();

  const question = await readQuestion(captain);

  await expect(tv.getByRole('heading', { name: question.text })).toBeVisible();

  await choose(captain, question.wrong);

  await expect(scores).toHaveText(['Léa a répondu ✓', 'Tom …']);

  await choose(captain, question.right);

  await second.getByRole('button', { name: question.wrong }).click();

  await expect(captain.getByRole('heading', { name: 'Regarde la télé !' })).toBeVisible();

  await expect(captain.getByRole('heading', { name: 'Bien joué !' })).toBeVisible();

  await expect(second.getByRole('heading', { name: 'Raté !' })).toBeVisible();

  await expect(second.getByText(`La bonne réponse : ${question.right}.`)).toBeVisible();

  await expect(second.getByRole('button')).toHaveCount(0);

  await expect(scores).toHaveText([/^Léa \+1[0-5]\d · 1[0-5]\d points$/u, 'Tom +0 · 0 points']);

  await captain.getByRole('button', { name: 'Question suivante' }).click();

  const next = await readQuestion(captain);

  expect(next.text).not.toBe(question.text);

  await choose(captain, next.wrong);

  await second.getByRole('button', { name: next.wrong }).click();

  await expect(scores).toHaveText([/^Léa \+0 · 1[0-5]\d points$/u, 'Tom +0 · 0 points']);
});
