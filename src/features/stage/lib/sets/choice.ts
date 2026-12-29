import type { RoundOf, TvPlayer } from '@/features/game/lib/round-view';
import { RUN_SECONDS } from '@/features/game/lib/steps/run';
import { isRevealed } from '@/features/game/lib/steps/steps';
import { absentBefore } from '@/features/stage/lib/absent';
import { platformOrder, START_FALLS_AT } from '@/features/stage/lib/fall/order';
import { GAIN_HEIGHT } from '@/features/stage/lib/gain';
import { isCrowd, spread } from '@/features/stage/lib/layout';
import { PLATFORM, PLATFORM_FRONT, platformX } from '@/features/stage/lib/platforms';

import { frameOfPlayers } from './frame';
import type { PartOf, SetPlan, Shot } from './set';
import { QUESTION, RANKING } from './shots';

const ROW = [3, 1.95] satisfies [perRow: number, gap: number];
const CROWDED_ROW = [4, 1.55] satisfies [perRow: number, gap: number];

const RUN: Shot = { camera: [0, 13.5, 13.5], target: [0, 0, -4.2] };
const SUSPENSE: Shot = { camera: [0, 11.5, 12], target: [0, 0, -5] };

const closeUpOn = (x: number) =>
  ({ camera: [x * 0.6, 14.3, 12.8], target: [x * 0.8, 0.1, -5.5] }) satisfies Shot;

const spotOn = (x: number, rank: number, [perRow, gap]: [perRow: number, gap: number]) =>
  [x + spread(rank, perRow, gap), PLATFORM.z + 2.5 - Math.floor(rank / perRow) * 2.45] satisfies [
    number,
    number,
  ];

const playOnPlatforms = (
  players: TvPlayer[],
  { choices, rightAnswer }: RoundOf<'choice'>,
  { falls, toldAt }: ReturnType<typeof platformOrder>,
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

  const partOf: PartOf = index => {
    const player = players[index];

    if (typeof player?.answer !== 'number') {
      const spot = free[absentBefore(players, index)];

      return {
        actsAt: START_FALLS_AT,
        risesAt: toldAt + 0.4,
        ...(spot === undefined ? {} : { afloat: spotOn(spot.x, spot.rank, row) }),
      };
    }

    const { answer } = player;

    return {
      target: spotOn(platformX(answer, choices.length), playersOn(answer).indexOf(player), row),
      outcome: answer === rightAnswer ? 'wins' : 'falls',
      actsAt: falls.get(answer) ?? toldAt,
    };
  };

  return partOf;
};

const shotOf = ({ step }: RoundOf<'choice'>, focus: SetPlan['focus'], seconds: number) => {
  if (step === 'question') {
    return QUESTION;
  }

  if (step === 'ranking') {
    return RANKING;
  }

  if (step === 'reveal' && focus !== null) {
    return closeUpOn(focus.x);
  }

  return step === 'run' && seconds < RUN_SECONDS ? RUN : SUSPENSE;
};

export const choiceSet = (players: TvPlayer[], round: RoundOf<'choice'>) => {
  const { choices, rightAnswer } = round;
  const order = platformOrder(round);
  const partOf = playOnPlatforms(players, round, order);

  const focus =
    rightAnswer === null ? null : { x: platformX(rightAnswer, choices.length), z: PLATFORM.z };

  return {
    kind: 'choice' as const,
    round,
    order,
    falls: rightAnswer === null ? [] : [START_FALLS_AT, ...order.falls.values()],
    focus,
    front: PLATFORM_FRONT,
    isWide: false,
    partOf,
    frameOf: view =>
      isRevealed(round)
        ? frameOfPlayers(players, round, {
            partOf,
            focus,
            gainHeight: GAIN_HEIGHT,
            view,
          })
        : null,
    shotAt: seconds => shotOf(round, focus, seconds),
  } satisfies SetPlan & Record<string, unknown>;
};
