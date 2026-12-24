import type { Page } from '@playwright/test';

import type { Question } from '@/features/game/lib/engine';
import { QUESTIONS } from '@/server/questions';

import { expect, join, openPhone, openTv, test as base } from './fixtures';

// WARNING: the default 5 seconds are shorter than the reveal and the ranking
const NEXT_STEP = { timeout: 20_000 };

const clickOn = async (phone: Page, name: string) => {
  await phone.getByRole('button', { name }).click();
};

const choose = async (phone: Page, choice: string) => {
  await clickOn(phone, choice);

  await expect(phone.getByRole('button', { name: choice })).toHaveAttribute('aria-pressed', 'true');
};

const typeNumber = async (phone: Page, number: string) => {
  const field = phone.getByLabel('Ton nombre');

  await expect(field).toHaveAttribute('inputmode', 'decimal');

  await field.fill(number);

  await clickOn(phone, 'Valider');
};

const giveNumber = async (phone: Page, number: string) => {
  await typeNumber(phone, 'beaucoup');

  await expect(phone.getByRole('alert')).toHaveText('Écris un nombre, comme 12, -5 ou 3,5.');

  await typeNumber(phone, number);

  await expect(phone.getByText(`Ta réponse : ${number}`)).toBeVisible();
};

const typeText = async (phone: Page, text: string) => {
  await phone.getByLabel('Ta réponse').fill(text);

  await clickOn(phone, 'Valider');
};

const giveText = async (phone: Page, text: string) => {
  await typeText(phone, text);

  await expect(phone.getByText(`Ta réponse : ${text}`)).toBeVisible();
};

const RIGHT_TEXT = /· \+1[0-5]\d$/u;

const inFrench = (number: number) => String(number).replace('.', ',');

const scoresOn = (tv: Page) => tv.getByRole('list', { name: 'Scores' }).getByRole('listitem');

const acceptText = async ({ tv, captain, second }: Record<'tv' | 'captain' | 'second', Page>) => {
  await expect(second.getByRole('button', { name: 'Accepter' })).toHaveCount(0);

  await clickOn(captain, 'Aucune idée Accepter');

  await expect(scoresOn(tv)).toHaveText([RIGHT_TEXT, RIGHT_TEXT]);

  await expect(second.getByRole('heading', { name: 'Bien joué !' })).toBeVisible();

  await expect(captain.getByRole('button', { name: 'Accepter' })).toHaveCount(0);
};

const expectNoCorrection = async ({ captain }: { captain: Page }) => {
  await expect(captain.getByRole('button', { name: 'Accepter' })).toHaveCount(0);
};

const expectationsOf = (question: Question) => {
  if (question.type === 'choice') {
    const right = question.choices[question.rightAnswer];

    return {
      right,
      rightWording: right,
      wrong: question.choices[(question.rightAnswer + 1) % 4] ?? '',
      send: clickOn,
      give: choose,
      rightScore: /\+1[0-5]\d · /u,
      wrongScore: /\+0 · /u,
      wrongTitle: 'Raté !',
      tiedScore: /\+0 · /u,
      correct: expectNoCorrection,
    };
  }

  if (question.type === 'text') {
    return {
      right: question.rightAnswer.toUpperCase(),
      rightWording: question.rightAnswer,
      wrong: 'Aucune idée',
      send: typeText,
      give: giveText,
      rightScore: RIGHT_TEXT,
      wrongScore: /Aucune idée · \+0$/u,
      wrongTitle: 'Raté !',
      tiedScore: /Aucune idée · \+0$/u,
      correct: acceptText,
    };
  }

  const right = inFrench(question.rightAnswer);
  const wrong = inFrench(question.rightAnswer + 1);

  return {
    right,
    rightWording: `${right} ${question.unit ?? ''}`.trim(),
    wrong,
    send: typeNumber,
    give: giveNumber,
    rightScore: new RegExp(`${right} · \\+150$`, 'u'),
    wrongScore: new RegExp(`${wrong} · \\+60$`, 'u'),
    wrongTitle: 'Bien joué ! +60 points',
    tiedScore: new RegExp(`${wrong} · \\+100$`, 'u'),
    correct: expectNoCorrection,
  };
};

const readQuestion = async (phone: Page) => {
  await expect(phone.getByRole('timer')).toBeVisible(NEXT_STEP);

  const text = await phone.getByRole('heading').textContent();

  const question = QUESTIONS.find(other => other.text === text)!;

  return { ...question, ...expectationsOf(question) };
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

const rankingOn = (tv: Page) => tv.getByRole('list', { name: 'Classement' }).getByRole('listitem');

test.describe('a full game', () => {
  test.describe.configure({ mode: 'serial' });

  test('the captain picks a length and starts', async ({ screens: { captain, second } }) => {
    await join(captain, 'Léa');

    const start = captain.getByRole('button', { name: 'Lancer la partie' });

    await expect(start).toBeDisabled();

    await join(second, 'Tom');

    await expect(second.getByRole('heading', { name: 'Bienvenue' })).toBeVisible();

    await expect(second.getByRole('button', { name: 'Lancer la partie' })).toHaveCount(0);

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

    await question.give(captain, question.wrong);

    await expect(scoresOn(tv)).toHaveText(['Léa a répondu ✓', 'Tom …']);

    await question.give(captain, question.right);

    await question.send(second, question.wrong);

    await expect(captain.getByRole('heading', { name: 'Regarde la télé !' })).toBeVisible();

    await expect(captain.getByRole('heading', { name: 'Bien joué !' })).toBeVisible();

    await expect(second.getByRole('heading', { name: question.wrongTitle })).toBeVisible();

    await expect(second.getByText(`La bonne réponse : ${question.rightWording}.`)).toBeVisible();

    await expect(tv.getByText(question.funFact)).toBeVisible();

    await expect(scoresOn(tv)).toHaveText([question.rightScore, question.wrongScore]);

    await expect(rankingOn(tv)).toHaveText(
      [/^1er Léa 1[0-5]\d points$/u, /^2e Tom (?:0|60) points$/u],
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

      await question.give(captain, question.wrong);

      await question.send(second, question.wrong);

      await expect(scoresOn(tv)).toHaveText([question.tiedScore, question.tiedScore], NEXT_STEP);

      await question.correct({ tv, captain, second });

      await expect(rankingOn(tv)).toHaveCount(2, NEXT_STEP);
    });
  }

  test('the last question counts double and leads to the podium', async ({
    screens: { tv, captain, second, asked },
  }) => {
    const question = await readQuestion(captain);

    expect(asked).not.toContain(question.text);

    const corrected = QUESTIONS.filter(
      ({ type, text }) => type === 'text' && asked.slice(1).includes(text),
    );

    expect(corrected).not.toHaveLength(0);

    for (const screen of [tv, captain, second]) {
      await expect(screen.getByText('Dernière question')).toBeVisible();
    }

    await question.give(captain, question.wrong);

    await question.send(second, question.right);

    await expect(second.getByRole('heading', { name: 'Tu as gagné !' })).toBeVisible(NEXT_STEP);

    await expect(captain.getByRole('heading', { name: 'Tu finis 2e !' })).toBeVisible();

    await expect(tv.getByRole('heading', { name: 'Podium' })).toBeVisible();

    await expect(rankingOn(tv)).toHaveText([
      /^1er Tom ▲monte de 1 \d+ points$/u,
      /^2e Léa ▼descend de 1 \d+ points$/u,
    ]);
  });

  test('the captain starts another game with the same players', async ({
    screens: { tv, captain, second },
  }) => {
    await captain.getByRole('button', { name: 'Rejouer' }).click();

    const question = await readQuestion(captain);

    await question.give(captain, question.wrong);

    await question.send(second, question.wrong);

    await expect(scoresOn(tv)).toHaveText([question.tiedScore, question.tiedScore]);
  });
});
