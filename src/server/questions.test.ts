import { describe, expect, it } from 'vite-plus/test';

import { matchesText } from '@/features/game/engine/text-answer';
import { MAX_LIE_LENGTH } from '@/features/game/lib/bluff/lies';
import { MAX_TEXT_LENGTH } from '@/features/game/lib/limits';
import { formatNumber, parseNumber } from '@/features/game/lib/number';
import { signLines } from '@/features/stage/lib/sign';

import { QUESTIONS } from './questions';

const TWELVE_NORMAL_GAMES = 180;

const TWELVE_LONGEST_SHARES = 60;

const byTheme = [...Map.groupBy(QUESTIONS, ({ theme }) => theme).values()];

const choiceQuestions = QUESTIONS.filter(question => question.type === 'choice');
const numberQuestions = QUESTIONS.filter(question => question.type === 'number');
const textQuestions = QUESTIONS.filter(question => question.type === 'text');

describe('the questions', () => {
  it('fill twelve normal games without a repeat', () => {
    expect(new Set(QUESTIONS.map(({ text }) => text)).size).toBe(QUESTIONS.length);
    expect(QUESTIONS.length).toBeGreaterThanOrEqual(TWELVE_NORMAL_GAMES);
  });

  it('cover at least 8 themes, each with easy, medium and hard ones', () => {
    expect(byTheme.length).toBeGreaterThanOrEqual(8);

    for (const questions of byTheme) {
      expect(new Set(questions.map(({ difficulty }) => difficulty)).size).toBe(3);
    }
  });

  it.each(QUESTIONS)('have at most two other themes: $text', ({ theme, otherThemes = [] }) => {
    expect(otherThemes.length).toBeLessThanOrEqual(2);
    expect(new Set([theme, ...otherThemes]).size).toBe(otherThemes.length + 1);
  });

  it.each(QUESTIONS)(
    'explain the answer in 130 characters at most, 3 lines on the TV: $text',
    ({ explanation }) => {
      expect(explanation).toMatch(/^\S.{10,128}[.!]$/u);
    },
  );
});

describe('the multiple-choice questions', () => {
  it.each(choiceQuestions)(
    'have different choices, with the right one: $text',
    ({ choices, rightAnswer }) => {
      expect(new Set(choices).size).toBe(choices.length);
      expect(choices[rightAnswer]).toBeDefined();
    },
  );

  it.each(choiceQuestions)('have choices that fit on the platforms: $text', ({ choices }) => {
    expect(choices.map(choice => signLines(choice).join(' '))).toStrictEqual(choices);
  });

  it.each([2, 4])('put the right answer in every place about as often: %i choices', count => {
    const questions = choiceQuestions.filter(({ choices }) => choices.length === count);

    const counts = Array.from(
      { length: count },
      (_, place) => questions.filter(({ rightAnswer }) => rightAnswer === place).length,
    );

    expect(Math.max(...counts) - Math.min(...counts)).toBeLessThanOrEqual(2);
  });
});

const bluffs = choiceQuestions.flatMap(({ text, choices, rightAnswer, otherWordings }) =>
  otherWordings
    ? [
        {
          text,
          choices,
          otherWordings,
          truth: choices[rightAnswer] ?? '',
          readyMade: choices.filter((_, index) => index !== rightAnswer),
        },
      ]
    : [],
);

describe('the questions marked for the bluff', () => {
  it('fill the share of bluffs of twelve of the longest games', () => {
    expect(bluffs.length).toBeGreaterThanOrEqual(TWELVE_LONGEST_SHARES);
  });

  it.each(bluffs)('have 3 ready-made lies, none of them the truth: $text', bluff => {
    const { truth, readyMade, otherWordings } = bluff;

    expect(readyMade).toHaveLength(3);
    expect(readyMade.filter(lie => matchesText(lie, [truth, ...otherWordings]))).toStrictEqual([]);
  });

  it.each(bluffs)('have choices and wordings as short as a lie: $text', bluff => {
    const texts = [...bluff.choices, ...bluff.otherWordings];

    expect(texts.filter(({ length }) => length > MAX_LIE_LENGTH)).toStrictEqual([]);
  });

  it.each(bluffs)(
    'list only wordings that the truth does not already match: $text',
    ({ truth, otherWordings }) => {
      expect(otherWordings.filter(wording => matchesText(wording, [truth]))).toStrictEqual([]);
    },
  );
});

describe('the number questions', () => {
  it.each(numberQuestions)('have an answer that a phone can type: $text', ({ rightAnswer }) => {
    expect(parseNumber(formatNumber(rightAnswer))).toBe(rightAnswer);
  });
});

describe('the free-text questions', () => {
  it.each(textQuestions)(
    'have an answer that fits, and variants that it does not already match: $text',
    ({ rightAnswer, variants }) => {
      expect(rightAnswer.length).toBeLessThanOrEqual(MAX_TEXT_LENGTH);
      expect(variants.filter(variant => matchesText(variant, [rightAnswer]))).toStrictEqual([]);
    },
  );

  it.each(textQuestions)(
    'refuse the plausible wrong answers: $text',
    ({ rightAnswer, variants, nearMisses }) => {
      const accepted = nearMisses.filter(text => matchesText(text, [rightAnswer, ...variants]));

      expect(accepted).toStrictEqual([]);
    },
  );
});
