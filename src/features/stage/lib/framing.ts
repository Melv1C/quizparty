import { Euler, MathUtils, Matrix4, Vector3 } from 'three';

import type { RoundView, TvPlayer } from '@/features/game/lib/round-view';

import { pointsOfBluff } from './bluff/framing';
import type { Hole } from './fall/hole';
import { orbitPlaces } from './fall/orbit';
import { playOnRuler } from './fall/play-on-ruler';
import { isCrowd, PLATFORM } from './layout';
import type { Part } from './motion';
import { focusOf, playOnBlocks, playOnPlatforms } from './parts';
import { ARROW } from './ruler';

type Vector = [x: number, y: number, z: number];

export interface Shot {
  camera: Vector;
  target: Vector;
}

/** What must stay in view, and the part of the screen it has: each side goes from -1 to 1. */
export interface Frame {
  points: Vector[];
  space: { left: number; right: number; bottom: number; top: number };
}

/** From the top of the screen to its bottom, in degrees. */
export const FIELD_OF_VIEW = 42;

const HALF_SLOPE = Math.tan(MathUtils.degToRad(FIELD_OF_VIEW / 2));
const PITCH = 0.72;
const NEAREST = 21;
const TURN_TO_SCENE = 0.35;

const reachBetween = (points: { along: number; ahead: number }[], low: number, high: number) => {
  const highest = Math.max(...points.map(({ along, ahead }) => along - high * ahead));
  const lowest = Math.min(...points.map(({ along, ahead }) => along - low * ahead));

  return {
    furthest: (lowest - highest) / (high - low),
    middleAt: (ahead: number) => (highest + high * ahead + lowest + low * ahead) / 2,
  };
};

/**
 * The closest shot that shows every point in its part of the screen. When this part is on a side,
 * the camera turns a little to it: from too far aside, the right block would hide those beside it.
 */
export function closestShot({ points, space }: Frame, aspect: number) {
  const [left, right] = [space.left * HALF_SLOPE * aspect, space.right * HALF_SLOPE * aspect];
  const turn = TURN_TO_SCENE * Math.atan((left + right) / 2);
  const [across, up, back] = [new Vector3(), new Vector3(), new Vector3()];

  new Matrix4()
    .makeRotationFromEuler(new Euler(-PITCH, turn, 0, 'YXZ'))
    .extractBasis(across, up, back);

  const places = points.map(point => new Vector3(...point));
  const aheadOf = (place: Vector3) => -place.dot(back);

  const horizontal = reachBetween(
    places.map(place => ({ along: place.dot(across), ahead: aheadOf(place) })),
    left,
    right,
  );

  const vertical = reachBetween(
    places.map(place => ({ along: place.dot(up), ahead: aheadOf(place) })),
    space.bottom * HALF_SLOPE,
    space.top * HALF_SLOPE,
  );

  const ahead = Math.min(
    horizontal.furthest,
    vertical.furthest,
    Math.min(...places.map(place => aheadOf(place))) - NEAREST,
  );

  const camera = new Vector3()
    .addScaledVector(across, horizontal.middleAt(ahead))
    .addScaledVector(up, vertical.middleAt(ahead))
    .addScaledVector(back, -ahead);

  return {
    camera: camera.toArray(),
    target: camera.clone().addScaledVector(back, -NEAREST).toArray(),
  } satisfies Shot;
}

type NoBluff = Exclude<RoundView, { type: 'bluff' }>;

type Bluff = Extract<RoundView, { type: 'bluff' }>;

const partOf = (players: TvPlayer[], round: NoBluff) => {
  if (round.type === 'text') {
    return playOnBlocks(players, round.text);
  }

  return round.type === 'number'
    ? playOnRuler(players, typeof round.rightAnswer === 'number' ? round.rightAnswer : null).partOf
    : playOnPlatforms(players, round);
};

/** Where the feet of each player are once those who fell float at the height `float`. */
export const placesOf = (players: TvPlayer[], round: NoBluff, float: number) => {
  const partAt = partOf(players, round);

  return players.map((_, index) => {
    const part: Partial<Part> = partAt(index);
    const { target = [0, 0], afloat = target, outcome = 'falls' } = part;
    const [x, z] = outcome === 'falls' ? afloat : target;

    return [x, outcome === 'falls' ? float : 0, z] satisfies Vector;
  });
};

const HALF_WIDTH = 0.9;
const WAIST = 0.8;

const WHOLE_SCREEN = { left: -0.95, right: 0.95, bottom: -0.92, top: 0.92 };
const BESIDE_RANKING = { left: -0.19, right: 0.98, bottom: -0.92, top: 0.88 };

const rowsOfScores = ({ type, isLast }: RoundView, count: number) => {
  if ((type === 'choice' || type === 'bluff') && !isLast) {
    return 0;
  }

  return (isCrowd(count) ? 2 : 1) + (type === 'text' ? 1 : 0);
};

const betweenTexts = (round: RoundView, count: number) => ({
  left: -0.98,
  right: 0.98,
  bottom: 0.1 * rowsOfScores(round, count) - 0.59,
  top: 0.6,
});

const spaceOf = (round: RoundView, count: number) =>
  round.step === 'ranking' ? BESIDE_RANKING : betweenTexts(round, count);

const answerAt = (type: RoundView['type'], x: number) => {
  const foot = [x, -2, PLATFORM.z + PLATFORM.size[1] / 2] satisfies Vector;

  return type === 'number'
    ? [
        foot,
        [x - 3, ARROW.top, ARROW.z] satisfies Vector,
        [x + 3, ARROW.top, ARROW.z] satisfies Vector,
      ]
    : [foot];
};

const UNDER_CARD = { left: -0.97, right: 0.97, bottom: -0.93, top: 0.74 };

const bluffSpaceOf = (round: Bluff, count: number) => {
  if (round.step === 'vote') {
    return { ...UNDER_CARD, bottom: isCrowd(count) ? -0.7 : -0.8, top: 0.6 };
  }

  return round.step === 'run' || round.step === 'fall' ? UNDER_CARD : spaceOf(round, count);
};

/** What the screen must show of a bluff, and what the TV must show around its texts, once someone floats, below an arrow or beside the ranking. Someone who goes round a hole may be anywhere on their orbit, which a screen without these texts must show too. */
export const frameOf = (
  players: TvPlayer[],
  round: RoundView,
  {
    float,
    hole,
    isUnderTexts = true,
  }: { float: number; hole: Hole | null; isUnderTexts?: boolean },
) => {
  if (round.type === 'bluff') {
    const seen = pointsOfBluff(players, round, { float, hole });

    return (
      seen && {
        points: seen,
        space: isUnderTexts ? bluffSpaceOf(round, players.length) : WHOLE_SCREEN,
      }
    );
  }

  if (!isUnderTexts && hole === null) {
    return null;
  }

  const places = placesOf(players, round, float);

  if (round.step !== 'ranking' && round.type !== 'number' && places.every(([, y]) => y === 0)) {
    return null;
  }

  const focusX = focusOf(players, round);

  const heightOf = (index: number) => {
    if ((players[index]?.gain ?? 0) === 0) {
      return places[index]?.[1] === 0 ? 4 : 3.2;
    }

    return { choice: 4, number: 4.9, text: 6.2 }[round.type];
  };

  const orbit = hole === null ? null : orbitPlaces(hole, float);

  const points = places.flatMap((place, index) => {
    const whereabouts = orbit === null || place[1] === 0 ? [place] : orbit;

    return whereabouts.flatMap(([x, y, z]) =>
      [-HALF_WIDTH, HALF_WIDTH].flatMap(side => [
        [x + side, y === 0 ? 0 : y + WAIST, z] satisfies Vector,
        [x + side, y + heightOf(index), z] satisfies Vector,
      ]),
    );
  });

  return {
    points: [...points, ...(focusX === null ? [] : answerAt(round.type, focusX))],
    space: isUnderTexts ? spaceOf(round, players.length) : WHOLE_SCREEN,
  };
};
