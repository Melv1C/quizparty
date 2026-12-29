import { PLATFORM_FRONT } from '@/features/stage/lib/platforms';

import type { PartOf, SetPlan, Shot } from './set';

const LOBBY: Shot = { camera: [0, 12.5, 19], target: [0, 0.4, 1.4] };

const noPart: PartOf = () => ({});

export const LOBBY_SET = {
  kind: 'lobby' as const,
  falls: [],
  focus: null,
  front: PLATFORM_FRONT,
  isWide: false,
  partOf: noPart,
  frameOf: () => null,
  shotAt: () => LOBBY,
} satisfies SetPlan & Record<string, unknown>;
