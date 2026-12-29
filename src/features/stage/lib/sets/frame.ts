import type { RoundView, TvPlayer } from '@/features/game/lib/round-view';
import { RANKING_SHARE, writesScores } from '@/features/game/lib/tv-texts';
import { orbitPlaces } from '@/features/stage/lib/fall/orbit';
import { GAIN_ROOM } from '@/features/stage/lib/gain';
import { isCrowd } from '@/features/stage/lib/layout';
import { PLATFORM_FRONT } from '@/features/stage/lib/platforms';

import type { Frame, PartOf, SetPlan, Vector, View } from './set';

const HALF_WIDTH = 0.9;
const WAIST = 0.8;
const NAME_TOP = { standing: 4, floating: 3.2 };

const WHOLE_SCREEN = { left: -0.95, right: 0.95, bottom: -0.92, top: 0.92 };
const BESIDE_RANKING = { left: RANKING_SHARE * 2 - 0.99, right: 0.98, bottom: -0.92, top: 0.88 };

const scoreRowsOf = (round: RoundView, count: number) => {
  if (!writesScores(round)) {
    return 0;
  }

  return (isCrowd(count) ? 2 : 1) + (round.type === 'text' ? 1 : 0);
};

/** The part of the screen that the texts of the TV leave to the scene of `count` players, once everyone knows the right answer. */
export const spaceOf = (round: RoundView, { isUnderTexts }: View, count: number) => {
  if (!isUnderTexts) {
    return WHOLE_SCREEN;
  }

  const space: Frame['space'] =
    round.step === 'ranking'
      ? BESIDE_RANKING
      : { left: -0.98, right: 0.98, bottom: 0.1 * scoreRowsOf(round, count) - 0.59, top: 0.6 };

  return space;
};

const placeOf = (partOf: PartOf, index: number, float: number) => {
  const { target = [0, 0], afloat = target, outcome = 'falls' } = partOf(index);
  const [x, z] = outcome === 'falls' ? afloat : target;

  return [x, outcome === 'falls' ? float : 0, z] satisfies Vector;
};

/**
 * What the screen must show once some players float: all of them, their points and the right answer.
 * Someone who goes round a hole may be anywhere on their orbit. Null when the usual shot shows it all.
 */
export const frameOfPlayers = (
  players: TvPlayer[],
  round: RoundView,
  {
    partOf,
    focus,
    gainHeight,
    overAnswer = [],
    view,
  }: Pick<SetPlan, 'partOf' | 'focus'> & {
    /** Where the points of who wins some are */
    gainHeight: number;
    /** What the scene shows over the right answer */
    overAnswer?: Vector[];
    view: View;
  },
) => {
  const { float, hole, isUnderTexts } = view;
  const places = players.map((_, index) => placeOf(partOf, index, float));
  const isAnyAfloat = places.some(([, y]) => y !== 0);

  if (!isUnderTexts && hole === null) {
    return null;
  }

  if (round.step === 'reveal' && overAnswer.length === 0 && !isAnyAfloat) {
    return null;
  }

  const points = places.flatMap((place, index) => {
    const isAfloat = place[1] !== 0;
    const nameTop = isAfloat ? NAME_TOP.floating : NAME_TOP.standing;
    const top = (players[index]?.gain ?? 0) === 0 ? nameTop : gainHeight + GAIN_ROOM;

    return (isAfloat && hole !== null ? orbitPlaces(hole, float) : [place]).flatMap(([x, y, z]) =>
      [-HALF_WIDTH, HALF_WIDTH].flatMap(side => [
        [x + side, isAfloat ? y + WAIST : 0, z] satisfies Vector,
        [x + side, y + top, z] satisfies Vector,
      ]),
    );
  });

  const foot = focus === null ? [] : [[focus.x, -2, PLATFORM_FRONT] satisfies Vector];

  return {
    points: [...points, ...foot, ...overAnswer],
    space: spaceOf(round, view, players.length),
    from: 0,
  } satisfies Frame;
};
