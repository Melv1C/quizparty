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
  gainHeightOf,
}: {
  players: TvPlayer[];
  step: Part['step'];
  partOf?: (index: number) => Partial<Part>;
  /** One for each player */
  captions?: ReactNode[];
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
        gain={player.gain}
        step={step}
        width={isCrowd(players.length) ? 1.45 : 1.9}
        height={gainHeightOf?.(index) ?? GAIN_HEIGHT}
      />
    </Character>
  ));
}
