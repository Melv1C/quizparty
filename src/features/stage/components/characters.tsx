import type { ReactNode } from 'react';

import type { TvPlayer } from '@/features/game/lib/round-view';
import { homeOf } from '@/features/stage/lib/layout';
import type { Part } from '@/features/stage/lib/motion';

import { Character } from './character';

/** Everyone on the stage, each with their look, and what the scene puts above their head. */
export function Characters({
  players,
  step,
  partOf,
  captions,
}: {
  players: TvPlayer[];
  step: Part['step'];
  partOf?: (index: number) => Partial<Part>;
  /** One for each player */
  captions?: ReactNode[];
}) {
  return players.map((player, index) => (
    <Character
      key={player.name}
      name={player.name}
      look={player.look}
      isGhost={!player.isConnected}
      part={{
        step,
        home: homeOf(index),
        target: homeOf(index),
        outcome: 'falls',
        ...partOf?.(index),
      }}
    >
      {captions?.[index]}
    </Character>
  ));
}
