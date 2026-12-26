import type { RoundView, TvPlayer } from '@/features/game/lib/round-view';

import { homeOf, isCrowd, PLATFORM, platformX, spread } from './layout';
import { PODIUM } from './podium';
import { layRuler, standOn } from './ruler';

const ROW = [3, 1.95] satisfies [perRow: number, gap: number];
const CROWDED_ROW = [4, 1.55] satisfies [perRow: number, gap: number];

const BEFORE_RULER = { gap: 2.2, z: 0 };

const absentBefore = (players: TvPlayer[], end = players.length) =>
  players.slice(0, end).filter(({ answer }) => answer === null).length;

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

/** The ruler that fits the answers, and the part of each player on it, or in front of it without an answer. */
export const playOnRuler = (players: TvPlayer[], rightAnswer: number | null) => {
  const answers = players.map(({ answer }) => (typeof answer === 'number' ? answer : null));
  const given = answers.filter(answer => answer !== null);
  const runRuler = layRuler(given);
  const ruler = rightAnswer === null ? runRuler : layRuler([...given, rightAnswer]);
  const [runEnds, spots] = [standOn(runRuler, answers), standOn(ruler, answers)];

  const partOf = (index: number) => {
    const [spot, runEnd] = [spots[index], runEnds[index]];

    return spot && runEnd
      ? {
          target: spot,
          runEnd,
          outcome: (players[index]?.gain ?? 0) > 0 ? ('wins' as const) : ('stays' as const),
        }
      : {
          afloat: [
            spread(absentBefore(players, index), absentBefore(players), BEFORE_RULER.gap),
            BEFORE_RULER.z,
          ] satisfies [number, number],
        };
  };

  return { ruler, partOf };
};

/** The part of each player on the platforms of the choices, the fastest at the front. Those who did not answer come back up where the wrong ones stood. */
export const playOnPlatforms = (
  players: TvPlayer[],
  { choices, rightAnswer }: Extract<RoundView, { type: 'choice' }>,
) => {
  const row = isCrowd(players.length) ? CROWDED_ROW : ROW;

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

      return spot === undefined ? {} : { afloat: spotOn(spot.x, spot.rank, row) };
    }

    const { answer } = player;

    return {
      target: spotOn(platformX(answer, choices.length), playersOn(answer).indexOf(player), row),
      outcome: answer === rightAnswer ? ('wins' as const) : ('falls' as const),
    };
  };
};

const BEFORE_BLOCKS = 5.4;

/** The block of a player on a free-text question. */
export const blockOf = (index: number, count: number) => {
  const perRow = Math.min(6, count);
  const front = count > 6 ? 2.4 : -0.6;

  return [spread(index, perRow, 3.9), front - Math.floor(index / 6) * 6.6] satisfies [
    number,
    number,
  ];
};

/** The part of each player on the blocks of a free-text question. Those at the back come back up before the front row, whose blocks and signs would hide them. */
export const playOnBlocks = (players: TvPlayer[]) => (index: number) => {
  const block = blockOf(index, players.length);
  const player = players[index];
  const [x, z] = block;

  return {
    home: block,
    target: block,
    afloat: [x, index < 6 ? z : BEFORE_BLOCKS] satisfies [number, number],
    outcome: (player?.gain ?? 0) > 0 ? ('wins' as const) : ('falls' as const),
    isHolding: (player?.answer ?? null) !== null,
  };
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

  return round.type === 'choice'
    ? platformX(rightAnswer, round.choices.length)
    : playOnRuler(players, rightAnswer).ruler.xOf(rightAnswer);
};
