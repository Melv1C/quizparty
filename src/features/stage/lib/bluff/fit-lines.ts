const MAX_LINES = 3;

const waysToSplit = (text: string) => {
  const [first = '', ...others] = text.split(' ');
  let ways = [first];

  for (const word of others) {
    ways = ways.flatMap(way => [`${way} ${word}`, `${way}\n${word}`]);
  }

  return ways.map(way => way.split('\n')).filter(({ length }) => length <= MAX_LINES);
};

/** A text on up to 3 lines, cut between its words where it can be the biggest, and the size of its font. */
export const fitLines = (
  text: string,
  {
    width,
    height,
    largest,
    widthOf,
    measuredAt,
  }: {
    width: number;
    height: number;
    /** The biggest font, for a short text */
    largest: number;
    widthOf: (line: string) => number;
    /** The size of the font that `widthOf` measures with */
    measuredAt: number;
  },
) => {
  const options = waysToSplit(text).map(lines => {
    const widest = Math.max(...lines.map(line => widthOf(line)));

    return { lines, size: Math.min(largest, (measuredAt * width) / widest, height / lines.length) };
  });

  let best = { lines: [text], size: 0 };

  for (const option of options) {
    if (option.size > best.size) {
      best = option;
    }
  }

  return best;
};
