import { use, type ReactNode } from 'react';

import type { TvPlayer } from '@/features/game/lib/round-view';
import { joinOrbit } from '@/features/stage/lib/fall/orbit';
import { GAIN_HEIGHT, GAIN_ROOM, GAIN_SHAPE } from '@/features/stage/lib/gain';
import { homeOf, isCrowd } from '@/features/stage/lib/layout';
import { MineContext } from '@/features/stage/lib/mine';
import { mouthOf } from '@/features/stage/lib/reactions/bubbles';
import { SetContext } from '@/features/stage/lib/set-context';
import type { PartOf } from '@/features/stage/lib/sets/set';
import { AmbienceContext } from '@/features/stage/lib/worlds/ambience';

import { Character } from './character';
import { Gain } from './gain';
import { Mark } from './mark';

export function Characters({
  players,
  partOf,
  captions,
  hasGains = false,
  gainHeightOf,
  labelsOf,
}: {
  players: TvPlayer[];
  partOf: PartOf;
  /** One for each player */
  captions?: ReactNode[];
  /** Whether the points they win pop up */
  hasGains?: boolean;
  /** How high the points they win pop up */
  gainHeightOf?: (index: number) => number;
  /** How much higher their name is, and how wide their points can be, when they stand close together */
  labelsOf?: (index: number) => { lift: number; room?: number };
}) {
  const mine = use(MineContext);
  const { float } = use(AmbienceContext);
  const { step, hole } = use(SetContext);

  const lastTurn = Math.max(1, players.filter(({ hasAnswered }) => hasAnswered).length - 1);

  const cast = joinOrbit(
    players.map((player, index) => ({
      player,
      step,
      home: homeOf(index),
      target: homeOf(index),
      turn: player.faster / lastTurn,
      outcome: 'falls' as const,
      surface: float,
      ...partOf(index),
    })),
    hole,
  );

  return cast.map(({ player, ...part }, index) => {
    const gain = hasGains ? player.gain : 0;
    const { lift = 0, room = Infinity } = labelsOf?.(index) ?? {};
    const gainHeight = (gainHeightOf?.(index) ?? GAIN_HEIGHT) + lift;
    const gainWidth = Math.min(room, isCrowd(players.length) ? 1.45 : 1.9);
    const top = gainHeight + (gain > 0 ? gainWidth * GAIN_SHAPE.top : 0);

    return (
      <Character
        key={player.name}
        name={player.name}
        look={player.look}
        gesture={player.gesture}
        isGhost={!player.isConnected}
        part={part}
        lift={lift}
      >
        {captions?.[index]}
        <Gain gain={gain} width={gainWidth} height={gainHeight} />
        {player.name === mine && player.line === null && (
          <Mark height={gainHeight + (gain > 0 ? GAIN_ROOM : 0)} />
        )}
        <group name={mouthOf(player.name)} position-y={top} />
      </Character>
    );
  });
}
