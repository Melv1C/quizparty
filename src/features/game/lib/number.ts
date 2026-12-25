/** How many characters a player can type for a number. */
export const MAX_NUMBER_LENGTH = 15;

export const MAX_NUMBER = 10 ** MAX_NUMBER_LENGTH;

const NUMBER = /^-?\d+(?:,\d+)?$/u;

const FRENCH = new Intl.NumberFormat('fr-FR', { useGrouping: 'min2', maximumFractionDigits: 10 });

/** Read a number typed the French way, such as "-38,83" or "10 000", or null. */
export const parseNumber = (text: string) => {
  const compact = text.replaceAll(/\s/gu, '');

  return NUMBER.test(compact) ? Number(compact.replace(',', '.')) : null;
};

/** Write a number the French way. Four digits stay together, because they are often a year. */
export const formatNumber = (number: number) => FRENCH.format(number);
