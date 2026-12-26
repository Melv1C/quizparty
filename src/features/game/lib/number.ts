/** How many characters a player can type for a number. */
export const MAX_NUMBER_LENGTH = 15;

export const MAX_NUMBER = 10 ** MAX_NUMBER_LENGTH;

const NUMBER = /^-?\d+(?:[.,]\d+)?$/u;

const MAYBE_THOUSANDS = /^-?[1-9]\d{0,2}\.\d{3}$/u;

const FRENCH = new Intl.NumberFormat('fr-FR', { useGrouping: 'min2', maximumFractionDigits: 10 });

/** Read a number typed the French way, such as "-38,83" or "10 000", or null, also for "10.000", which can be ten or ten thousand. */
export const parseNumber = (text: string) => {
  const compact = text.replaceAll(/\s/gu, '');

  return NUMBER.test(compact) && !MAYBE_THOUSANDS.test(compact)
    ? Number(compact.replace(',', '.'))
    : null;
};

/** Write a number the French way. Four digits stay together, because they are often a year. */
export const formatNumber = (number: number) => FRENCH.format(number);

/** "0 point", "1 point", "143 points". */
export const pointsOf = (points: number) => `${points}\u00A0${points < 2 ? 'point' : 'points'}`;
