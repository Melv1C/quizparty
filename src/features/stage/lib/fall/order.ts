import { votesOn } from '@/features/game/lib/bluff/lies';
import { lieFalls, pieceFalls, platformFalls } from '@/features/game/lib/fall/times';
import type { RoundView, TvPlayer } from '@/features/game/lib/round-view';
import { scatter } from '@/features/stage/lib/scatter';

/** When the platform where they waited falls, with those who did not answer, in seconds after the first tremor. */
export const START_FALLS_AT = 0.25;

type Choice = Extract<RoundView, { type: 'choice' }>;

type Bluff = Extract<RoundView, { type: 'bluff' }>;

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

/**
 * When each lie of a bluff falls, by proposal, and when everyone knows the truth, in seconds after the
 * first tremor. The votes only change the times: in their order, a block with few votes that still
 * stands would be the truth.
 */
export const lieOrder = (players: TvPlayer[], { text, choices, rightAnswer }: Bluff) => {
  const votes = votesOn(
    choices.length,
    players.map(({ answer }) => answer),
  );

  const order = shuffle(
    choices.map((_, choice) => choice).filter(choice => choice !== rightAnswer),
    text,
  );

  const { falls, toldAt } = lieFalls(order.map(lie => votes[lie] ?? 0));

  return { falls: fallsOf(order, falls), toldAt };
};

/** When the block of each player without points falls, by index, on a free-text question. */
export const blockOrder = (players: TvPlayer[], text: string) => {
  const wrong = players.flatMap(({ gain }, index) => (gain > 0 ? [] : [index]));

  return fallsOf(shuffle(wrong, text), pieceFalls(wrong.length));
};
