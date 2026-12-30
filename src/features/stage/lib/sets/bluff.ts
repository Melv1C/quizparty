import { votesOn } from '@/features/game/lib/bluff/lies';
import type { RoundOf, TvPlayer } from '@/features/game/lib/round-view';
import { isSuspense } from '@/features/game/lib/steps/steps';
import { blocksOf } from '@/features/stage/lib/bluff/blocks';
import { pointsOfBluff } from '@/features/stage/lib/bluff/frame';
import { labelsOnProposals, playOnProposals } from '@/features/stage/lib/bluff/parts';
import { lieOrder, START_FALLS_AT } from '@/features/stage/lib/fall/order';
import { isCrowd } from '@/features/stage/lib/layout';
import { PLATFORM_FRONT } from '@/features/stage/lib/platforms';

import { spaceOf } from './frame';
import type { SetPlan, View } from './set';
import { QUESTION } from './shots';

const UNDER_CARD = { left: -0.97, right: 0.97, bottom: -0.93, top: 0.74 };

const spaceFor = (round: RoundOf<'bluff'>, view: View, count: number) => {
  const { step } = round;

  if (view.isUnderTexts && step === 'vote') {
    return { ...UNDER_CARD, bottom: isCrowd(count) ? -0.7 : -0.8, top: 0.6 };
  }

  return view.isUnderTexts && isSuspense(round) ? UNDER_CARD : spaceOf(round, view, count);
};

export const bluffSet = (players: TvPlayer[], round: RoundOf<'bluff'>) => {
  const { choices, rightAnswer } = round;
  const blocks = blocksOf(choices.length);
  const order = lieOrder(players, round);
  const partOf = playOnProposals(players, round, order);
  const right = rightAnswer === null ? undefined : blocks[rightAnswer];

  return {
    kind: 'bluff' as const,
    round,
    blocks,
    order,
    votes: votesOn(
      choices.length,
      players.map(({ answer }) => answer),
    ),
    labelsOf: labelsOnProposals(players, round),
    falls: rightAnswer === null ? [] : [START_FALLS_AT, ...order.falls.values()],
    focus: right === undefined ? null : { x: right.x, z: right.z },
    front: PLATFORM_FRONT,
    isWide: true,
    partOf,
    frameOf: view =>
      blocks.length === 0
        ? null
        : {
            points: pointsOfBluff(players, round, { blocks, partOf, view }),
            space: spaceFor(round, view, players.length),
            from: 0,
          },
    shotAt: () => QUESTION,
  } satisfies SetPlan & Record<string, unknown>;
};
