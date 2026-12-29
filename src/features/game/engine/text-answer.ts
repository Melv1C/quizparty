const LEADING_ARTICLE = /^(?:l|le|la|les|un|une|des|du) /u;

const withoutAccents = (text: string) =>
  text
    .toLowerCase()
    .replaceAll('œ', 'oe')
    .replaceAll('æ', 'ae')
    .normalize('NFD')
    .replaceAll(/\p{M}/gu, '');

const normalise = (text: string) =>
  withoutAccents(text)
    .replaceAll(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()
    .replace(LEADING_ARTICLE, '')
    .replaceAll(' ', '');

const digitsOf = (text: string) => text.replaceAll(/\D/gu, '');

const typosAllowed = (text: string) => {
  const letters = text.length - digitsOf(text).length;

  if (letters < 5) {
    return 0;
  }

  return letters < 9 ? 1 : 2;
};

const typosBetween = (a: string, b: string) => {
  let beforePrevious: number[] = [];
  let previous = Array.from({ length: b.length + 1 }, (_, j) => j);

  for (let i = 1; i <= a.length; i += 1) {
    const current = [i];

    for (let j = 1; j <= b.length; j += 1) {
      const isSwap = i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1];

      current[j] = Math.min(
        (previous[j] ?? 0) + 1,
        (current[j - 1] ?? 0) + 1,
        (previous[j - 1] ?? 0) + (a[i - 1] === b[j - 1] ? 0 : 1),
        isSwap ? (beforePrevious[j - 2] ?? 0) + 1 : Infinity,
      );
    }

    [beforePrevious, previous] = [previous, current];
  }

  return previous[b.length] ?? 0;
};

/** A text as every proposal of a bluff is written, so that nothing in its spelling gives the truth away: in capitals, without accents or a leading article. */
export const onBoard = (text: string) =>
  withoutAccents(text)
    .replaceAll(/\s+/gu, ' ')
    .replaceAll("'", '’')
    .replace(/^(?:l[’ ] ?|(?:le|la|les|un|une|des|du) )(?=.)/u, '')
    .toUpperCase();

/** Whether two texts differ only by accents, capitals, punctuation, spaces or a leading article. */
export const isSameText = (a: string, b: string) => normalise(a) === normalise(b);

/** Whether a player's text is one of these right answers, small typos forgiven. */
export function matchesText(text: string, rightAnswers: string[]) {
  const given = normalise(text);

  return rightAnswers.some(rightAnswer => {
    const right = normalise(rightAnswer);

    return digitsOf(given) === digitsOf(right) && typosBetween(given, right) <= typosAllowed(right);
  });
}
