import { RUN_TIME, type RoundView } from '@/features/game/lib/round-view';

import { PODIUM } from './podium';

type Vector = [x: number, y: number, z: number];

interface Shot {
  camera: Vector;
  target: Vector;
}

const LOBBY: Shot = { camera: [0, 12.5, 19], target: [0, 0.4, 1.4] };
const QUESTION: Shot = { camera: [0, 17, 17.6], target: [0, 0.3, -1.1] };
const RUN: Shot = { camera: [0, 13.5, 13.5], target: [0, 0, -4.2] };
const SUSPENSE: Shot = { camera: [0, 11.5, 12], target: [0, 0, -5] };
const RULER: Shot = { camera: [0, 13, 15], target: [0, 0, -4.6] };
const SIGNS: Shot = { camera: [0, 16, 20], target: [0, 1.5, -1.4] };
const RANKING: Shot = { camera: [0, 15, 24], target: [0, -2, -8] };
const RANKING_ASIDE: Shot = { camera: [-7.5, 13.5, 17], target: [-7.5, -1.5, -6] };
const PODIUM_ALL: Shot = { camera: [0, 12.5, 21], target: [0, 1.2, -2] };

const nearerTo = (x: number) =>
  ({ camera: [x * 0.3, 16, 16.4], target: [x * 0.3, 0.4, -5.2] }) satisfies Shot;

const FALL_SECONDS = 1.3;
const PODIUM_LOOK_SECONDS = 1.9;

const closeUpOn = (x: number) =>
  ({ camera: [x * 0.6, 14.3, 12.8], target: [x * 0.8, 0.1, -5.5] }) satisfies Shot;

const podiumShot = (seconds: number) => {
  const block = PODIUM.findLast(({ delay }) => seconds < delay + PODIUM_LOOK_SECONDS);

  if (block === undefined) {
    return PODIUM_ALL;
  }

  return {
    camera: [block.x * 0.7, block.top + 5, 11],
    target: [block.x, block.top + 1.6, -5],
  } satisfies Shot;
};

/** What the scene is about: `focusX` is where the right answer is, when it has one place. */
export interface Scene {
  step: RoundView['step'] | 'lobby';
  type: RoundView['type'];
  focusX: number | null;
  /** The ranking leaves the right of the screen to the scene */
  isAside?: boolean;
}

/** Where the camera is and what it looks at, `seconds` after the step began. */
export function shotAt({ step, type, focusX, isAside = false }: Scene, seconds: number) {
  if (step === 'lobby') {
    return LOBBY;
  }

  if (step === 'podium') {
    return podiumShot(seconds);
  }

  if (step === 'ranking') {
    return isAside ? RANKING_ASIDE : RANKING;
  }

  if (step === 'reveal' && focusX !== null && seconds > FALL_SECONDS) {
    return type === 'number' ? nearerTo(focusX) : closeUpOn(focusX);
  }

  if (type === 'text') {
    return SIGNS;
  }

  if (step === 'question') {
    return QUESTION;
  }

  if (type === 'number') {
    return RULER;
  }

  return step === 'run' && seconds < RUN_TIME / 1000 ? RUN : SUSPENSE;
}
