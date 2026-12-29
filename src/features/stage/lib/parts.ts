import { toldAt } from '@/features/game/lib/fall/times';
import type { RoundView, TvPlayer } from '@/features/game/lib/round-view';

import { blocksOf } from './bluff/blocks';
import { blockOf } from './fall/blocks';
import { blockOrder, platformOrder, START_FALLS_AT } from './fall/order';
import { absentBefore, playOnRuler } from './fall/play-on-ruler';
import { homeOf, isCrowd, PLATFORM, platformX, spread } from './layout';
import type { Part } from './motion';
import { PODIUM } from './podium';

const ROW = [3, 1.95] satisfies [perRow: number, gap: number];
const CROWDED_ROW = [4, 1.55] satisfies [perRow: number, gap: number];

const spotOn = (x: number, rank: number, [perRow, gap]: [perRow: number, gap: number]) =>
  [x + spread(rank, perRow, gap), PLATFORM.z + 2.5 - Math.floor(rank / perRow) * 2.45] satisfies [
    number,
    number,
  ];

/** The part of a player on the podium, or in front of it. */
export const finishOf = (players: TvPlayer[], index: number) => {
  const place = players[index]?.place;
  const block = PODIUM.find(other => other.place === place);

  if (block === undefined) {
    return { home: homeOf(index) };
  }

  const rank = players.slice(0, index).filter(other => other.place === place).length;
  const perRow = Math.min(3, players.filter(other => other.place === place).length);

  const home = [
    block.x + spread(rank, perRow, 1.7),
    PLATFORM.z + 1.4 - Math.floor(rank / 3) * 1.4,
  ] satisfies [number, number];

  return {
    home,
    ground: block.top,
    delay: block.delay,
    outcome: place === 1 ? ('wins' as const) : ('stays' as const),
  };
};

/** The part of each player on the platforms of the choices, the fastest at the front. Those who did not answer come back up where the wrong ones stood, once all have fallen. */
export const playOnPlatforms = (
  players: TvPlayer[],
  round: Extract<RoundView, { type: 'choice' }>,
) => {
  const { choices, rightAnswer } = round;
  const row = isCrowd(players.length) ? CROWDED_ROW : ROW;
  const falls = platformOrder(round);
  const told = toldAt(round);

  const fastestFirst = players.toSorted((a, b) => a.faster - b.faster);
  const playersOn = (choice: number) => fastestFirst.filter(({ answer }) => answer === choice);

  const free = choices
    .map((_, choice) => ({ x: platformX(choice, choices.length), choice }))
    .filter(({ choice }) => choice !== rightAnswer)
    .flatMap(({ x, choice }) =>
      players.map((_, rank) => ({ x, rank: rank + playersOn(choice).length })),
    )
    .toSorted((a, b) => a.rank - b.rank);

  return (index: number) => {
    const player = players[index];

    if (typeof player?.answer !== 'number') {
      const spot = free[absentBefore(players, index)];

      return {
        actsAt: START_FALLS_AT,
        risesAt: told + 0.4,
        ...(spot === undefined ? {} : { afloat: spotOn(spot.x, spot.rank, row) }),
      } satisfies Partial<Part>;
    }

    const { answer } = player;

    return {
      target: spotOn(platformX(answer, choices.length), playersOn(answer).indexOf(player), row),
      outcome: answer === rightAnswer ? 'wins' : 'falls',
      actsAt: falls.get(answer) ?? told,
    } satisfies Partial<Part>;
  };
};

const BEFORE_BLOCKS = 5.4;

/** The part of each player on the blocks of a free-text question. Those at the back come back up before the front row, whose blocks and signs would hide them. */
export const playOnBlocks = (players: TvPlayer[], text: string) => {
  const falls = blockOrder(players, text);

  return (index: number) => {
    const block = blockOf(index, players.length);
    const player = players[index];
    const [x, z] = block;

    return {
      home: block,
      target: block,
      afloat: [x, index < 6 ? z : BEFORE_BLOCKS] satisfies [number, number],
      outcome: (player?.gain ?? 0) > 0 ? ('wins' as const) : ('falls' as const),
      actsAt: falls.get(index) ?? toldAt({ type: 'text' }),
      isHolding: (player?.answer ?? null) !== null,
    };
  };
};

/** What happens on the stage at this step of the round. */
export const partStepOf = ({ step }: { step: RoundView['step'] | 'lobby' }) => {
  if (step === 'vote') {
    return 'question';
  }

  return step === 'fall' || step === 'ranking' ? 'reveal' : step;
};

/** Where the right answer of this round is, when it has one place. */
export const focusOf = (players: TvPlayer[], round: RoundView) => {
  const { rightAnswer } = round;

  if (round.step === 'podium') {
    return 0;
  }

  if (typeof rightAnswer !== 'number') {
    return null;
  }

  if (round.type === 'bluff') {
    return blocksOf(round.choices.length)[rightAnswer]?.x ?? null;
  }

  return round.type === 'choice'
    ? platformX(rightAnswer, round.choices.length)
    : playOnRuler(players, rightAnswer).ruler.xOf(rightAnswer);
};

/** How far the right answer is: one of a bluff can be in the back row. */
export const focusDepthOf = (round: RoundView | null) =>
  round?.type === 'bluff' && round.step !== 'podium' && typeof round.rightAnswer === 'number'
    ? blocksOf(round.choices.length)[round.rightAnswer]?.z
    : undefined;
