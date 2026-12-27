import type { Page } from '@playwright/test';

import type { Question } from '@/features/game/engine/question';
import { formatNumber } from '@/features/game/lib/number';
import { letterOf, typeset } from '@/features/game/lib/wording';
import { QUESTIONS } from '@/server/questions';

import { expect } from './fixtures';

const clickOn = async (phone: Page, name: string) => {
  await phone.getByRole('button', { name, exact: true }).click();
};

/** Pick `choice` and see it selected. */
export const choose = async (phone: Page, choice: string) => {
  await clickOn(phone, choice);

  await expect(phone.getByRole('button', { name: choice, exact: true })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
};

const giveChoice = async (phone: Page, choice: string) => {
  await choose(phone, choice);

  await expect(phone.getByRole('button', { name: choice, exact: true })).toBeDisabled();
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

const RIGHT_TEXT = /· \+1[0-5]\d · \d+ points$/u;

const expectationsOf = (question: Question) => {
  if (question.type === 'choice') {
    const right = question.choices[question.rightAnswer] ?? '';

    return {
      right,
      rightWording: `${letterOf(question.rightAnswer)} · ${right}`,
      wrong: question.choices[(question.rightAnswer + 1) % question.choices.length] ?? '',
      send: clickOn,
      give: giveChoice,
      rightScore: /\+1[0-5]\d · /u,
      wrongScore: /\+0 · /u,
      wrongTitle: 'Raté !',
      tiedScore: /\+0 · /u,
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
      wrongScore: /Aucune idée · \+0 · \d+ points$/u,
      wrongTitle: 'Raté !',
      tiedScore: /Aucune idée · \+0 · \d+ points$/u,
    };
  }

  const right = formatNumber(question.rightAnswer);
  const wrong = formatNumber(question.rightAnswer + question.margin);

  return {
    right,
    rightWording: `${right} ${question.unit ?? ''}`.trim(),
    wrong,
    send: typeNumber,
    give: giveNumber,
    rightScore: new RegExp(`: ${right}[^·]* · \\+150 · `, 'u'),
    wrongScore: new RegExp(`: ${wrong}[^·]* · \\+0 · `, 'u'),
    wrongTitle: 'Raté !',
    tiedScore: new RegExp(`: ${wrong}[^·]* · \\+50 · `, 'u'),
  };
};

/** Read the question on this phone, with how to answer it and what the screens then say. */
export const readQuestion = async (phone: Page) => {
  await expect(phone.getByRole('timer')).toBeVisible();

  const text = (await phone.getByRole('heading').textContent()) ?? '';

  const question = QUESTIONS.find(other => typeset(other.text) === text)!;

  return { ...question, ...expectationsOf(question), text };
};
