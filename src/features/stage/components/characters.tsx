import type { ReactNode } from 'react';

import type { TvPlayer } from '@/features/game/lib/round-view';
import { GAIN_HEIGHT } from '@/features/stage/lib/gain';
import { homeOf, isCrowd } from '@/features/stage/lib/layout';
import type { Part } from '@/features/stage/lib/motion';

import { Character } from './character';
import { Gain } from './gain';

/** Everyone on the stage, each with their look, and what the scene puts above their head. */
export function Characters({
  players,
  step,
  partOf,
  captions,
  hasGains = false,
  gainHeightOf,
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
      <Gain
        gain={hasGains ? player.gain : 0}
        step={step}
        width={isCrowd(players.length) ? 1.45 : 1.9}
        height={gainHeightOf?.(index) ?? GAIN_HEIGHT}
      />
    </Character>
  ));
}
