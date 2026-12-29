import { spread } from '@/features/stage/lib/layout';

/** The blocks of a free-text question. */
export const BLOCK = { size: [2.6, 2.6] satisfies [x: number, z: number], gap: 3.9 };

const FRONT_ROW = 6;

/** The block of a player on a free-text question. */
export const blockOf = (index: number, count: number) =>
  [
    spread(index, Math.min(FRONT_ROW, count), BLOCK.gap),
    (count > FRONT_ROW ? 2.4 : -0.6) - Math.floor(index / FRONT_ROW) * 6.6,
  ] satisfies [x: number, z: number];

/** The z of the front of those blocks. */
export const frontOf = (count: number) => blockOf(0, count)[1] + BLOCK.size[1] / 2;
