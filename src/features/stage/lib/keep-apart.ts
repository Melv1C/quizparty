/** The nearest places to these, in the same order, that are at least `gap` apart. */
export const keepApart = (sorted: number[], gap: number) => {
  const groups: { start: number; count: number }[] = [];

  for (const [index, x] of sorted.entries()) {
    let group = { start: x - index * gap, count: 1 };
    let last = groups.at(-1);

    while (last !== undefined && last.start > group.start) {
      const count = last.count + group.count;

      group = { start: (last.start * last.count + group.start * group.count) / count, count };

      groups.pop();

      last = groups.at(-1);
    }

    groups.push(group);
  }

  return groups
    .flatMap(({ start, count }) => Array.from({ length: count }, () => start))
    .map((start, index) => start + index * gap);
};
