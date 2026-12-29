import type { TvPlayer } from '@/features/game/lib/round-view';
import { podiumDropAt } from '@/features/game/lib/steps/drops';
import { spread } from '@/features/stage/lib/layout';
import { PLATFORM, PLATFORM_FRONT } from '@/features/stage/lib/platforms';

import type { PartOf, SetPlan, Shot } from './set';

export const PODIUM = [
  { place: 1, x: 0, top: 3.6 },
  { place: 2, x: -PLATFORM.size[0], top: 2.2 },
  { place: 3, x: PLATFORM.size[0], top: 1 },
] as const;

const EVERYONE: Shot = { camera: [0, 12.5, 21], target: [0, 1.2, -2] };
const LOOK_SECONDS = 1.9;

const shotAt = (seconds: number) => {
  const block = PODIUM.findLast(({ place }) => seconds < podiumDropAt(place) + LOOK_SECONDS);

  if (block === undefined) {
    return EVERYONE;
  }

  return {
    camera: [block.x * 0.7, block.top + 5, 11],
    target: [block.x, block.top + 1.6, -5],
  } satisfies Shot;
};

const partIn = (players: TvPlayer[]) => {
  const partOf: PartOf = index => {
    const place = players[index]?.place;
    const block = PODIUM.find(other => other.place === place);

    if (block === undefined) {
      return {};
    }

    const rank = players.slice(0, index).filter(other => other.place === place).length;
    const perRow = Math.min(3, players.filter(other => other.place === place).length);

    return {
      home: [block.x + spread(rank, perRow, 1.7), PLATFORM.z + 1.4 - Math.floor(rank / 3) * 1.4],
      ground: block.top,
      delay: podiumDropAt(block.place),
      outcome: place === 1 ? 'wins' : 'stays',
    };
  };

  return partOf;
};

export const podiumSet = (players: TvPlayer[]) =>
  ({
    kind: 'podium' as const,
    falls: [],
    focus: { x: 0, z: PLATFORM.z },
    front: PLATFORM_FRONT,
    isWide: false,
    partOf: partIn(players),
    frameOf: () => null,
    shotAt,
  }) satisfies SetPlan & Record<string, unknown>;
