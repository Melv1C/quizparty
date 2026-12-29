import type { RoundOf, TvPlayer } from '@/features/game/lib/round-view';
import { PIECES_TOLD_AT } from '@/features/game/lib/steps/falls';
import { isRevealed } from '@/features/game/lib/steps/steps';
import { blockOrder } from '@/features/stage/lib/fall/order';
import { spread } from '@/features/stage/lib/layout';

import { frameOfPlayers } from './frame';
import type { PartOf, SetPlan, Shot } from './set';
import { RANKING } from './shots';

export const BLOCK = { size: [2.6, 2.6] satisfies [x: number, z: number], gap: 3.9 };

const FRONT_ROW = 6;
const BEFORE_BLOCKS = 5.4;

/** Where the points are over a sign. */
export const OVER_SIGN = 5.2;

const SIGNS: Shot = { camera: [0, 16, 20], target: [0, 1.5, -1.4] };

const blockOf = (index: number, count: number) =>
  [
    spread(index, Math.min(FRONT_ROW, count), BLOCK.gap),
    (count > FRONT_ROW ? 2.4 : -0.6) - Math.floor(index / FRONT_ROW) * 6.6,
  ] satisfies [x: number, z: number];

/** A block for each player, who lifts a sign on it. Those at the back come back up before the front row, whose blocks and signs would hide them. */
export const textSet = (players: TvPlayer[], round: RoundOf<'text'>) => {
  const blocks = players.map((_, index) => blockOf(index, players.length));
  const falls = blockOrder(players, round.text);

  const partOf: PartOf = index => {
    const block = blockOf(index, players.length);
    const player = players[index];
    const [x, z] = block;

    return {
      home: block,
      target: block,
      afloat: [x, index < FRONT_ROW ? z : BEFORE_BLOCKS],
      outcome: (player?.gain ?? 0) > 0 ? 'wins' : 'falls',
      actsAt: falls.get(index) ?? PIECES_TOLD_AT,
      isHolding: typeof player?.answer === 'string',
    };
  };

  return {
    kind: 'text' as const,
    round,
    blocks,
    order: { falls, toldAt: PIECES_TOLD_AT },
    falls: round.rightAnswer === null ? [] : [...falls.values()],
    focus: null,
    front: blockOf(0, players.length)[1] + BLOCK.size[1] / 2,
    isWide: false,
    partOf,
    frameOf: view =>
      isRevealed(round)
        ? frameOfPlayers(players, round, {
            partOf,
            focus: null,
            gainHeight: OVER_SIGN,
            view,
          })
        : null,
    shotAt: () => (round.step === 'ranking' ? RANKING : SIGNS),
  } satisfies SetPlan & Record<string, unknown>;
};
