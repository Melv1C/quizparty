import { use, type ReactNode } from 'react';

import type { TvPlayer } from '@/features/game/lib/round-view';
import { AMBIENCES, WorldContext } from '@/features/stage/lib/ambience';
import { HoleContext } from '@/features/stage/lib/fall/hole';
import { joinOrbit } from '@/features/stage/lib/fall/orbit';
import { GAIN_HEIGHT } from '@/features/stage/lib/gain';
import { homeOf, isCrowd } from '@/features/stage/lib/layout';
import { MineContext } from '@/features/stage/lib/mine';
import type { Part } from '@/features/stage/lib/motion';
import { mouthOf } from '@/features/stage/lib/reactions/bubbles';

import { Character } from './character';
import { Gain } from './gain';
import { Mark } from './mark';

/** Everyone on the stage, each with their look, and what the scene puts above their head. */
export function Characters({
  players,
  step,
  partOf,
  captions,
  hasGains = false,
  gainHeightOf,
  labelsOf,
}: {
  players: TvPlayer[];
  step: Part['step'];
  partOf?: (index: number) => Partial<Part>;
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
  const { float } = AMBIENCES[use(WorldContext)];

  const hole = use(HoleContext);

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
      ...partOf?.(index),
    })),
    hole,
  );

  return cast.map(({ player, ...part }, index) => {
    const gain = hasGains ? player.gain : 0;
    const { lift = 0, room = Infinity } = labelsOf?.(index) ?? {};
    const gainHeight = (gainHeightOf?.(index) ?? GAIN_HEIGHT) + lift;
    const gainWidth = Math.min(room, isCrowd(players.length) ? 1.45 : 1.9);
    const top = gainHeight + (gain > 0 ? gainWidth * 0.42 : 0);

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
          <Mark height={gainHeight + (gain > 0 ? 0.9 : 0)} />
        )}
        <group name={mouthOf(player.name)} position-y={top} />
      </Character>
    );
  });
}
