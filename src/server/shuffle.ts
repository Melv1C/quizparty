import { randomInt } from 'node:crypto';

/** The same items in a random order. */
export const shuffle = <Item>(items: Item[]) =>
  items
    .map(item => ({ item, order: randomInt(2 ** 32) }))
    .toSorted((a, b) => a.order - b.order)
    .map(({ item }) => item);
