import { describe, expect, it } from 'vite-plus/test';

import { isSameText, matchesText } from './text-answer';

describe(isSameText, () => {
  it.each([
    ['  marie   CURIE ', 'Marie Curie'],
    ['Saint-Exupéry', 'saint exupery'],
    ['J.K. Rowling !', 'JK Rowling'],
    ['L’océan', 'ocean'],
    ['une Pomme', 'La pomme'],
    ['le boeuf', 'Bœuf'],
    ['10 000', '10000'],
  ])('reads %j like %j', (given, expected) => {
    expect(isSameText(given, expected)).toBe(true);
  });

  it('keeps a word that only starts like an article, and an article alone', () => {
    expect(isSameText('Las Vegas', 's Vegas')).toBe(false);
    expect(isSameText('Un', 'Une')).toBe(false);
  });
});

describe(matchesText, () => {
  it.each([
    ['Lune', 'Lube', false],
    ['Paris', 'Pariss', true],
    ['Paris', 'Pris', true],
    ['Paris', 'Prais', true],
    ['Paris', 'Pries', false],
    ['Belgique', 'Belgqe', false],
    ['Australie', 'Ostralie', true],
    ['Australie', 'Ostrali', false],
  ])('for %j, answers %j with %j', (right, given, expected) => {
    expect(matchesText(given, [right])).toBe(expected);
  });

  it('forgives a typo beside digits, never in the digits', () => {
    expect(matchesText('Apolo 11', ['Apollo 11'])).toBe(true);
    expect(matchesText('Apollo 12', ['Apollo 11'])).toBe(false);
    expect(matchesText('Apollo', ['Apollo 1'])).toBe(false);
    expect(matchesText('Paris 2', ['Paris'])).toBe(false);
    expect(matchesText('1788', ['1789'])).toBe(false);
  });

  it('accepts every variant', () => {
    expect(matchesText('la grosse pomme', ['New York', 'Big Apple', 'Grosse Pomme'])).toBe(true);
    expect(matchesText('Boston', ['New York', 'Big Apple', 'Grosse Pomme'])).toBe(false);
  });
});
