import { Vector3, type PerspectiveCamera } from 'three';
import { describe, expect, it } from 'vite-plus/test';

import type { AnswerValue } from '@/features/game/lib/answer';
import type { RoundView } from '@/features/game/lib/round-view';
import { choiceRound, numberRound, playerWith, textRound } from '@/features/game/lib/test-round';
import { RANKING_SHARE } from '@/features/game/lib/tv-texts';
import { holeOf } from '@/features/stage/lib/fall/hole';
import { orbitAt } from '@/features/stage/lib/fall/orbit';
import { PLATFORM } from '@/features/stage/lib/platforms';
import { cameraOn, onScreen, SCREEN } from '@/features/stage/lib/render/test-camera';
import { AMBIENCES } from '@/features/stage/lib/worlds/ambience';

import { setOf, type StageSet } from './set-of';
import { BLOCK } from './text';

const FLOAT = -6;

interface Moment {
  name: string;
  round: RoundView;
  answers: (AnswerValue | null)[];
  cardTop: number;
}

const CHOICES = ['A', 'B', 'C', 'D'];

const alternately = (answer: AnswerValue, other: AnswerValue | null) =>
  Array.from({ length: 12 }, (_, index) => (index % 2 === 0 ? answer : other));

const everywhere = Array.from({ length: 12 }, (_, index) => index % 4);
const all = (answer: AnswerValue | null) => Array.from({ length: 12 }, () => answer);

const CHOICE_ROUNDS = CHOICES.flatMap((letter, right) => {
  const round = choiceRound(CHOICES, right);

  return [
    { name: `${letter}, everywhere`, round, answers: everywhere, cardTop: 870 },
    { name: `${letter}, 6 players`, round, answers: everywhere.slice(0, 6), cardTop: 870 },
    { name: `${letter}, all beside`, round, answers: all((right + 1) % 4), cardTop: 870 },
    { name: `${letter}, no answer`, round, answers: all(null), cardTop: 870 },
  ];
});

const TEXTS = alternately('oui', 'non');

const ROUNDS: Moment[] = [
  ...CHOICE_ROUNDS,
  { name: 'a text', round: textRound('oui'), answers: TEXTS, cardTop: 690 },
  { name: 'a text, 6 players', round: textRound('oui'), answers: TEXTS.slice(0, 6), cardTop: 745 },
  { name: 'a number', round: numberRound(9000), answers: alternately(12, null), cardTop: 745 },
];

const EYES = 1.75;

const playersOf = ({ round, answers }: Pick<Moment, 'round' | 'answers'>) =>
  answers.map(answer => playerWith(answer, answer === round.rightAnswer ? 100 : 0));

const waysTo = (eye: Vector3, camera: PerspectiveCamera) =>
  Array.from({ length: 200 }, (_, index) => camera.position.clone().lerp(eye, index / 200));

const viewOf = (step: 'reveal' | 'ranking', { round, answers }: Moment) => {
  const players = playersOf({ round, answers });
  const set = setOf(players, { ...round, step });
  const camera = cameraOn(set, { float: FLOAT, hole: null, isUnderTexts: true });

  const eyes = players.map((_, index) => {
    const { target = [0, 0], afloat = target, outcome } = set.partOf(index);
    const [[x, z], y] = outcome === 'wins' ? [target, 0] : [afloat, FLOAT];

    return new Vector3(x, y + EYES, z);
  });

  return { eyes, seen: eyes.map(eye => onScreen(eye, camera)), camera, focusX: set.focus?.x };
};

const isBehindRightBlock = (eye: Vector3, camera: PerspectiveCamera, focusX: number) =>
  waysTo(eye, camera).some(
    ({ x, y, z }) =>
      y < 0 &&
      Math.abs(x - focusX) < PLATFORM.size[0] / 2 &&
      Math.abs(z - PLATFORM.z) < PLATFORM.size[1] / 2,
  );

describe('the TV shows every face', () => {
  it.each(ROUNDS)('beside the ranking: $name', moment => {
    const { seen } = viewOf('ranking', moment);
    const [xs, ys] = [seen.map(({ x }) => x), seen.map(({ y }) => y)];

    expect(Math.min(...xs)).toBeGreaterThan(SCREEN.width * RANKING_SHARE + 30);
    expect(Math.max(...xs)).toBeLessThan(SCREEN.width - 30);
    expect(Math.min(...ys)).toBeGreaterThan(80);
    expect(Math.max(...ys)).toBeLessThan(SCREEN.height - 50);
  });

  it.each(ROUNDS)('between the question and the answer: $name', moment => {
    const { seen } = viewOf('reveal', moment);
    const [xs, ys] = [seen.map(({ x }) => x), seen.map(({ y }) => y)];

    expect(Math.min(...xs)).toBeGreaterThan(30);
    expect(Math.max(...xs)).toBeLessThan(SCREEN.width - 30);
    expect(Math.min(...ys)).toBeGreaterThan(200);

    expect(Math.max(...ys)).toBeLessThan(moment.cardTop);
  });

  it.each(CHOICE_ROUNDS)('and none behind the right block: $name', moment => {
    for (const step of ['reveal', 'ranking'] as const) {
      const { eyes, camera, focusX } = viewOf(step, moment);
      const hidden = eyes.filter(eye => isBehindRightBlock(eye, camera, Number(focusX)));

      expect(hidden.filter(({ y }) => y < 0)).toStrictEqual([]);
    }
  });
});

const BOARD = { front: 0.7, bottom: -2 };
const NAME = 2.95;

const standingIn = (set: StageSet) =>
  set.kind === 'text'
    ? set.blocks.flatMap(([x, z], index) =>
        set.partOf(index).outcome === 'wins' ? [{ x, z, size: BLOCK.size[0] }] : [],
      )
    : [{ x: Number(set.focus?.x), z: PLATFORM.z, size: PLATFORM.size[0] }];

const isIn = ({ x, y, z }: Vector3, block: { x: number; z: number; size: number }) =>
  y < 0 &&
  y > BOARD.bottom &&
  Math.abs(x - block.x) < block.size / 2 &&
  Math.abs(z - block.z) < block.size / 2 + BOARD.front;

const orbitViewOf = (step: 'reveal' | 'ranking', { round, answers }: Moment) => {
  const players = playersOf({ round, answers });
  const { float } = AMBIENCES.space;
  const set = setOf(players, { ...round, step });
  const hole = holeOf(set);
  const camera = cameraOn(set, { float, hole, isUnderTexts: true });
  const standing = standingIn(set);

  const around = (height: number) =>
    Array.from({ length: 48 }, (_, index) => {
      const { x, z } = orbitAt(hole, index / 48);

      return new Vector3(x, float + height, z);
    });

  const hidden = [...around(EYES), ...around(NAME)].filter(eye =>
    waysTo(eye, camera).some(place => standing.some(block => isIn(place, block))),
  );

  return { seen: around(EYES).map(eye => onScreen(eye, camera)), hidden };
};

describe('the TV shows every face around the black hole', () => {
  it.each(ROUNDS)('beside the ranking, all the way round: $name', moment => {
    const { seen, hidden } = orbitViewOf('ranking', moment);
    const [xs, ys] = [seen.map(({ x }) => x), seen.map(({ y }) => y)];

    expect(Math.min(...xs)).toBeGreaterThan(SCREEN.width * RANKING_SHARE + 30);
    expect(Math.max(...xs)).toBeLessThan(SCREEN.width - 30);
    expect(Math.min(...ys)).toBeGreaterThan(80);
    expect(Math.max(...ys)).toBeLessThan(SCREEN.height - 50);
    expect(hidden).toStrictEqual([]);
  });

  it.each(ROUNDS)('between the texts, all the way round: $name', moment => {
    const { seen, hidden } = orbitViewOf('reveal', moment);
    const [xs, ys] = [seen.map(({ x }) => x), seen.map(({ y }) => y)];

    expect(Math.min(...xs)).toBeGreaterThan(30);
    expect(Math.max(...xs)).toBeLessThan(SCREEN.width - 30);
    expect(Math.min(...ys)).toBeGreaterThan(200);
    expect(Math.max(...ys)).toBeLessThan(moment.cardTop);
    expect(hidden).toStrictEqual([]);
  });
});

describe('a remote player', () => {
  it.each(ROUNDS)('sees every face around the black hole: $name', ({ round, answers }) => {
    const players = playersOf({ round, answers });
    const { float } = AMBIENCES.space;

    const seen = (['reveal', 'ranking'] as const).flatMap(step => {
      const set = setOf(players, { ...round, step });
      const hole = holeOf(set);
      const camera = cameraOn(set, { float, hole, isUnderTexts: false });

      return Array.from({ length: 48 }, (_, index) => {
        const { x, z } = orbitAt(hole, index / 48);

        return new Vector3(x, float + EYES, z).project(camera);
      });
    });

    expect(Math.max(...seen.flatMap(({ x, y }) => [Math.abs(x), Math.abs(y)]))).toBeLessThan(0.95);
  });

  it('keeps the usual shots in a world with a ground', () => {
    const players = playersOf({ round: textRound('oui'), answers: TEXTS });

    expect(
      setOf(players, textRound('oui')).frameOf({ float: FLOAT, hole: null, isUnderTexts: false }),
    ).toBeNull();
  });
});
