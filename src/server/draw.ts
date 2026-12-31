import { createHash, randomInt } from 'node:crypto';

type Kind = 'code' | 'look' | 'world' | 'questions' | 'proposals';

const turns = new Map<Kind, number>();

let seed: string | null = null;

/**
 * Draws the same things again in the same order for the same `newSeed`, or at random without one. Each
 * kind has an order of its own: a game left behind still draws, which must not change the next questions.
 */
export const seedDraws = (newSeed: string | null = null) => {
  seed = newSeed;

  turns.clear();
};

/** A whole number from 0 to `max`, without `max`. */
export const drawBelow = (max: number, kind: Kind) => {
  if (seed === null) {
    return randomInt(max);
  }

  const turn = turns.get(kind) ?? 0;

  turns.set(kind, turn + 1);

  return createHash('sha256').update(`${kind} ${turn} ${seed}`).digest().readUIntBE(0, 6) % max;
};

export const shuffle = <Item>(items: Item[], kind: Kind) =>
  items
    .map(item => ({ item, order: drawBelow(2 ** 32, kind) }))
    .toSorted((a, b) => a.order - b.order)
    .map(({ item }) => item);
