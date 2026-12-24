import type { Page } from '@playwright/test';

import { QUESTIONS } from '@/server/questions';

import { expect, join, openPhone, openTv, test as base } from './fixtures';

// WARNING: the default 5 seconds are shorter than the reveal and the ranking
const NEXT_STEP = { timeout: 15_000 };

const readQuestion = async (phone: Page) => {
  await expect(phone.getByRole('timer')).toBeVisible(NEXT_STEP);

  const text = await phone.getByRole('heading').textContent();

  const question = QUESTIONS.find(other => other.text === text)!;

  return {
    text: question.text,
    funFact: question.funFact,
    right: question.choices[question.rightChoice],
    wrong: question.choices[(question.rightChoice + 1) % 4],
  };
};

const choose = async (phone: Page, choice: string) => {
  const button = phone.getByRole('button', { name: choice });

  await button.click();

  await expect(button).toHaveAttribute('aria-pressed', 'true');
};

interface Screens {
  tv: Page;
  captain: Page;
  second: Page;
  asked: string[];
}

const test = base.extend<object, { screens: Screens }>({
  screens: [
    async ({ browser }, use) => {
      const tv = await browser.newPage();

      const path = `/jouer/${await openTv(tv)}`;

      const [captain, second] = [await openPhone(browser, path), await openPhone(browser, path)];

      await use({ tv, captain, second, asked: [] });
    },
    { scope: 'worker' },
  ],
});

const scoresOn = (tv: Page) => tv.getByRole('list', { name: 'Scores' }).getByRole('listitem');

const rankingOn = (tv: Page) => tv.getByRole('list', { name: 'Classement' }).getByRole('listitem');

test.describe('a full game', () => {
  test.describe.configure({ mode: 'serial' });

  test('the captain picks a length and starts', async ({ screens: { captain, second } }) => {
    await join(captain, 'Léa');

    const start = captain.getByRole('button', { name: 'Lancer la partie' });

    await expect(start).toBeDisabled();

    await join(second, 'Tom');

    await expect(second.getByRole('heading', { name: 'Bienvenue' })).toBeVisible();

    await expect(second.getByRole('button')).toHaveCount(0);

    await expect(captain.getByRole('button', { name: '15' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );

    await choose(captain, '10');

    await start.click();
  });

  test('a question goes on to the ranking', async ({ screens: { tv, captain, second, asked } }) => {
    const question = await readQuestion(captain);

    asked.push(question.text);

    await expect(tv.getByRole('heading', { name: question.text })).toBeVisible();

    await expect(tv.getByText('Dernière question')).toBeHidden();

    await choose(captain, question.wrong);

    await expect(scoresOn(tv)).toHaveText(['Léa a répondu ✓', 'Tom …']);

    await choose(captain, question.right);

    await second.getByRole('button', { name: question.wrong }).click();

    await expect(captain.getByRole('heading', { name: 'Regarde la télé !' })).toBeVisible();

    await expect(captain.getByRole('heading', { name: 'Bien joué !' })).toBeVisible();

    await expect(second.getByRole('heading', { name: 'Raté !' })).toBeVisible();

    await expect(second.getByText(`La bonne réponse : ${question.right}.`)).toBeVisible();

    await expect(tv.getByText(question.funFact)).toBeVisible();

    await expect(scoresOn(tv)).toHaveText([
      /^Léa \+1[0-5]\d · 1[0-5]\d points$/u,
      'Tom +0 · 0 points',
    ]);

    await expect(rankingOn(tv)).toHaveText(
      [/^1er Léa 1[0-5]\d points$/u, '2e Tom 0 points'],
      NEXT_STEP,
    );
  });

  for (const number of QUESTIONS.slice(2, 10).map((_, index) => index + 2)) {
    test(`question ${number} comes by itself`, async ({
      screens: { tv, captain, second, asked },
    }) => {
      const question = await readQuestion(captain);

      expect(asked).not.toContain(question.text);

      asked.push(question.text);

      await choose(captain, question.wrong);

      await second.getByRole('button', { name: question.wrong }).click();

      await expect(rankingOn(tv)).toHaveCount(2, NEXT_STEP);
    });
  }

  test('the last question counts double and leads to the podium', async ({
    screens: { tv, captain, second, asked },
  }) => {
    const question = await readQuestion(captain);

    expect(asked).not.toContain(question.text);

    for (const screen of [tv, captain, second]) {
      await expect(screen.getByText('Dernière question')).toBeVisible();
    }

    await choose(captain, question.wrong);

    await second.getByRole('button', { name: question.right }).click();

    await expect(second.getByRole('heading', { name: 'Tu as gagné !' })).toBeVisible(NEXT_STEP);

    await expect(captain.getByRole('heading', { name: 'Tu finis 2e !' })).toBeVisible();

    await expect(tv.getByRole('heading', { name: 'Podium' })).toBeVisible();

    await expect(rankingOn(tv)).toHaveText([
      /^1er Tom ▲monte de 1 [23]\d\d points$/u,
      /^2e Léa ▼descend de 1 1[0-5]\d points$/u,
    ]);
  });

  test('the captain starts another game with the same players', async ({
    screens: { tv, captain, second },
  }) => {
    await captain.getByRole('button', { name: 'Rejouer' }).click();

    const question = await readQuestion(captain);

    await choose(captain, question.wrong);

    await second.getByRole('button', { name: question.wrong }).click();

    await expect(scoresOn(tv)).toHaveText(['Léa +0 · 0 points', 'Tom +0 · 0 points']);
  });
});
