import { pieceFalls, platformFalls } from '@/features/game/lib/fall/times';
import type { RoundView, TvPlayer } from '@/features/game/lib/round-view';
import { scatter } from '@/features/stage/lib/scatter';

/** When the platform where they waited falls, with those who did not answer, in seconds after the first tremor. */
export const START_FALLS_AT = 0.25;

type Choice = Extract<RoundView, { type: 'choice' }>;

const seedOf = (text: string) => {
  let seed = 7;

  for (const letter of text) {
    seed = (seed * 31 + (letter.codePointAt(0) ?? 0)) % 9973;
  }

  return seed;
};

const shuffle = (numbers: number[], text: string) => {
  const seed = seedOf(text);

  return numbers.toSorted((a, b) => scatter(seed + a * 7.3) - scatter(seed + b * 7.3));
};

const fallsOf = (order: number[], times: number[]) =>
  new Map(order.map((index, rank) => [index, times[rank] ?? 0]));

/**
 * When each wrong platform falls, by choice, in seconds after the first tremor. The order looks
 * random, and is the same on every screen: from left to right, it would give the answer away.
 */
export const platformOrder = ({ text, choices, rightAnswer }: Choice) =>
  fallsOf(
    shuffle(
      choices.map((_, choice) => choice).filter(choice => choice !== rightAnswer),
      text,
    ),
    platformFalls(choices.length),
  );

/** When the block of each player without points falls, by index, on a free-text question. */
export const blockOrder = (players: TvPlayer[], text: string) => {
  const wrong = players.flatMap(({ gain }, index) => (gain > 0 ? [] : [index]));

  return fallsOf(shuffle(wrong, text), pieceFalls(wrong.length));
};
