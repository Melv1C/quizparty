import type { RoundOf, TvPlayer } from '@/features/game/lib/round-view';
import { PIECES_TOLD_AT } from '@/features/game/lib/steps/falls';
import { isRevealed } from '@/features/game/lib/steps/steps';
import { START_FALLS_AT } from '@/features/stage/lib/fall/order';
import { PLATFORM, PLATFORM_FRONT } from '@/features/stage/lib/platforms';
import { playOnRuler } from '@/features/stage/lib/ruler/play-on-ruler';
import { ARROW } from '@/features/stage/lib/ruler/ruler';

import { frameOfPlayers } from './frame';
import type { SetPlan, Shot, Vector, View } from './set';
import { QUESTION, RANKING } from './shots';

/** Where the points are over the number of who gave it. */
export const OVER_NUMBER = 4;
const ARROW_SECONDS = 0.6;

const RULER_SHOT: Shot = { camera: [0, 13, 15], target: [0, 0, -4.6] };

const nearerTo = (x: number) =>
  ({ camera: [x * 0.3, 16, 16.4], target: [x * 0.3, 0.4, -5.2] }) satisfies Shot;

const shotOf = ({ step }: RoundOf<'number'>, focus: SetPlan['focus']) => {
  if (step === 'question') {
    return QUESTION;
  }

  if (step === 'ranking') {
    return RANKING;
  }

  return step === 'reveal' && focus !== null ? nearerTo(focus.x) : RULER_SHOT;
};

export const numberSet = (players: TvPlayer[], round: RoundOf<'number'>) => {
  const { step, rightAnswer } = round;
  const { ruler, safe, pieces, partOf } = playOnRuler(players, rightAnswer);
  const focus = rightAnswer === null ? null : { x: ruler.xOf(rightAnswer), z: PLATFORM.z };

  const frameWithArrow = (view: View) =>
    frameOfPlayers(players, round, {
      partOf,
      focus,
      gainHeight: OVER_NUMBER,
      overAnswer: [-0.5, 0.5].map(
        side => [(focus?.x ?? 0) + side * ARROW.width, ARROW.top, ARROW.z] satisfies Vector,
      ),
      view,
    });

  return {
    kind: 'number' as const,
    round,
    marks: ruler.marks,
    safe,
    pieces,
    falls: rightAnswer === null ? [] : [START_FALLS_AT, ...pieces.map(({ fallsAt }) => fallsAt)],
    focus,
    front: PLATFORM_FRONT,
    isWide: false,
    partOf,
    frameOf: view => {
      if (step === 'fall') {
        const frame = frameWithArrow(view);

        return frame && { ...frame, from: PIECES_TOLD_AT - ARROW_SECONDS };
      }

      return isRevealed(round) ? frameWithArrow(view) : null;
    },
    shotAt: () => shotOf(round, focus),
  } satisfies SetPlan & Record<string, unknown>;
};
