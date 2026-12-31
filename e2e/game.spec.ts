import type { Page } from '@playwright/test';

import type { Question } from '@/features/game/engine/question';
import { typeset } from '@/features/game/lib/wording';

import {
  expect,
  join,
  openPhone,
  openTv,
  pathByTv,
  scoresOn,
  skip,
  test as base,
  turnOffBluff,
} from './fixtures';
import { choose, readQuestion } from './questions';

interface Screens {
  tv: Page;
  captain: Page;
  second: Page;
  asked: string[];
  playedTypes: Set<Question['type']>;
}

const test = base.extend<object, { screens: Screens }>({
  screens: [
    async ({ browser }, use) => {
      const tv = await browser.newPage();

      const path = pathByTv(await openTv(tv));

      const [captain, second] = [await openPhone(browser, path), await openPhone(browser, path)];

      await use({ tv, captain, second, asked: [], playedTypes: new Set() });
    },
    { scope: 'worker' },
  ],
});

const rankingOn = (tv: Page) => tv.getByRole('list', { name: 'Classement' }).getByRole('listitem');

const playUnlessSeen = async (
  { tv, captain, second, playedTypes }: Screens,
  question: Awaited<ReturnType<typeof readQuestion>>,
  number: number,
) => {
  // WARNING: the test of the last question starts from the ranking of question 9
  if (number < 9 && playedTypes.has(question.type)) {
    return;
  }

  playedTypes.add(question.type);

  await question.give(captain, question.wrong);

  await question.send(second, question.wrong);

  await expect(scoresOn(tv)).toHaveText([question.tiedScore, question.tiedScore]);

  await expect(rankingOn(tv)).toHaveCount(2);
};

test.describe('a full game', () => {
  test.describe.configure({ mode: 'serial' });

  test('the captain picks a length and starts', async ({ screens: { captain, second } }) => {
    await join(captain, 'Léa');

    const start = captain.getByRole('button', { name: 'Lancer la partie' });

    await expect(start).toBeDisabled();

    await join(second, 'Tom');

    await expect(second.getByRole('heading', { name: 'Bienvenue' })).toBeVisible();

    await expect(second.getByRole('button', { name: 'Lancer la partie' })).toHaveCount(0);

    await expect(captain.getByRole('button', { name: '15', exact: true })).toHaveAttribute(
      'aria-pressed',
      'true',
    );

    await choose(captain, '10');

    await turnOffBluff(captain);

    await start.click();
  });

  test('a question goes on to the ranking', async ({
    screens: { tv, captain, second, asked, playedTypes },
  }) => {
    const question = await readQuestion(captain);

    asked.push(question.text);

    playedTypes.add(question.type);

    await expect(tv.getByRole('heading', { name: question.text })).toBeVisible();

    await expect(tv.getByText('Dernière question')).toBeHidden();

    for (const screen of [tv, captain]) {
      await expect(screen.getByText('Question 1 / 10')).toBeVisible();
    }

    await question.give(captain, question.right);

    await expect(captain.getByText('C’est validé !')).toBeVisible();

    await expect(scoresOn(tv)).toHaveText(['Léa a répondu', 'Tom …']);

    await question.send(second, question.wrong);

    await expect(captain.getByRole('heading', { name: 'Regarde la télé !' })).toBeVisible();

    await expect(captain.getByRole('heading', { name: /^(?:Bien joué|Pile) !$/u })).toBeVisible();

    await expect(second.getByRole('heading', { name: question.wrongTitle })).toBeVisible();

    await expect(second.getByText(`La bonne réponse : ${question.rightWording}`)).toBeVisible();

    await expect(tv.getByText(typeset(question.explanation))).toBeVisible();

    await expect(scoresOn(tv)).toHaveText([question.rightScore, question.wrongScore]);

    await expect(rankingOn(tv)).toHaveText([
      /^1er Léa \+(?<gain>1[0-5]\d) \k<gain> points$/u,
      /^2e Tom 0 points$/u,
    ]);

    await expect(tv.getByText('Question 1 / 10')).toBeVisible();

    await expect(tv.getByText('Le capitaine lance la prochaine question')).toBeVisible();

    await expect(second.getByRole('button', { name: 'Prochaine question' })).toHaveCount(0);
  });

  for (const number of [2, 3, 4, 5, 6, 7, 8, 9]) {
    test(`question ${number} comes once the captain asks for it`, async ({ screens }) => {
      const { captain, asked } = screens;

      await skip(captain);

      const question = await readQuestion(captain);

      expect(asked).not.toContain(question.text);

      asked.push(question.text);

      await playUnlessSeen(screens, question, number);
    });
  }

  test('the last question counts double and leads to the podium', async ({
    screens: { tv, captain, second, asked },
  }) => {
    await expect(tv.getByText('Prochaine question : la dernière !')).toBeVisible();

    await expect(captain.getByRole('button', { name: 'Dernière question' })).toBeVisible();

    await skip(captain);

    const question = await readQuestion(captain);

    expect(asked).not.toContain(question.text);

    for (const screen of [tv, captain, second]) {
      await expect(screen.getByText('Dernière question')).toBeVisible();

      await expect(screen.getByText('×2')).toBeVisible();
    }

    await question.give(captain, question.wrong);

    await question.send(second, question.right);

    await expect(second.getByText(/^1[0-5]\d ×2 = [23]\d\d$/u)).toBeVisible();

    await expect(scoresOn(tv).filter({ hasText: 'Tom' })).toContainText(/1[0-5]\d ×2/u);

    await expect(second.getByRole('heading', { name: 'Tu as gagné !' })).toBeVisible();

    await expect(captain.getByRole('heading', { name: 'Tu finis 2e !' })).toBeVisible();

    await expect(tv.getByRole('heading', { name: 'Podium' })).toBeVisible();

    await expect(rankingOn(tv)).toHaveText([
      /^1er ▲monte de 1 Tom \d+ points$/u,
      /^2e ▼descend de 1 Léa \d+ points$/u,
    ]);
  });

  test('the captain starts another game with the same players', async ({
    screens: { tv, captain, second },
  }) => {
    await captain.getByRole('button', { name: 'Rejouer' }).click();

    await captain.getByRole('button', { name: 'Lancer la partie' }).click();

    const question = await readQuestion(captain);

    await question.give(captain, question.wrong);

    await question.send(second, question.wrong);

    await expect(scoresOn(tv)).toHaveText([question.tiedScore, question.tiedScore]);
  });
});
