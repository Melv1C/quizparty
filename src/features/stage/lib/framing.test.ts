import { PerspectiveCamera, Vector3 } from 'three';
import { describe, expect, it } from 'vite-plus/test';

import type { AnswerValue } from '@/features/game/lib/answer';
import type { RoundView } from '@/features/game/lib/round-view';
import { choiceRound, numberRound, playerWith, textRound } from '@/features/game/lib/test-round';

import { AMBIENCES } from './ambience';
import { shotAt, type Scene } from './camera';
import { BLOCK, blockOf } from './fall/blocks';
import { holeOf } from './fall/hole';
import { orbitAt } from './fall/orbit';
import { FIELD_OF_VIEW, frameOf, placesOf } from './framing';
import { PLATFORM } from './layout';
import { focusOf, playOnBlocks } from './parts';

const FLOAT = -6;
const SCREEN = { width: 1920, height: 1080 };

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

const cameraOn = (scene: Scene, aspect = SCREEN.width / SCREEN.height) => {
  const shot = shotAt(scene, 5, aspect);
  const camera = new PerspectiveCamera(FIELD_OF_VIEW, aspect);

  camera.position.set(...shot.camera);

  camera.lookAt(new Vector3(...shot.target));

  camera.updateMatrixWorld();

  return camera;
};

const onScreen = (eye: Vector3, camera: PerspectiveCamera) => {
  const { x, y } = eye.clone().project(camera);

  return { x: ((1 + x) * SCREEN.width) / 2, y: ((1 - y) * SCREEN.height) / 2 };
};

const waysTo = (eye: Vector3, camera: PerspectiveCamera) =>
  Array.from({ length: 200 }, (_, index) => camera.position.clone().lerp(eye, index / 200));

const viewOf = (step: 'reveal' | 'ranking', { round, answers }: Moment) => {
  const players = playersOf({ round, answers });
  const focusX = focusOf(players, round);
  const frame = frameOf(players, { ...round, step }, { float: FLOAT, hole: null });
  const camera = cameraOn({ step, type: round.type, focusX, frame });

  const eyes = placesOf(players, round, FLOAT).map(([x, y, z]) => new Vector3(x, y + EYES, z));

  return { eyes, seen: eyes.map(eye => onScreen(eye, camera)), camera, focusX };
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

    expect(Math.min(...xs)).toBeGreaterThan(SCREEN.width * 0.4 + 30);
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

const standingIn = (round: RoundView, players: ReturnType<typeof playerWith>[]) => {
  if (round.type !== 'text') {
    return [{ x: Number(focusOf(players, round)), z: PLATFORM.z, size: PLATFORM.size[0] }];
  }

  const partOf = playOnBlocks(players, round.text);

  return players.flatMap((_, index) => {
    const [x, z] = blockOf(index, players.length);

    return partOf(index).outcome === 'wins' ? [{ x, z, size: BLOCK.size[0] }] : [];
  });
};

const isIn = ({ x, y, z }: Vector3, block: { x: number; z: number; size: number }) =>
  y < 0 &&
  y > BOARD.bottom &&
  Math.abs(x - block.x) < block.size / 2 &&
  Math.abs(z - block.z) < block.size / 2 + BOARD.front;

const orbitViewOf = (step: 'reveal' | 'ranking', { round, answers }: Moment) => {
  const players = playersOf({ round, answers });
  const { float } = AMBIENCES.space;
  const hole = holeOf(round, players.length);
  const frame = frameOf(players, { ...round, step }, { float, hole });
  const camera = cameraOn({ step, type: round.type, focusX: focusOf(players, round), frame });
  const standing = standingIn(round, players);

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

    expect(Math.min(...xs)).toBeGreaterThan(SCREEN.width * 0.4 + 30);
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
    const hole = holeOf(round, players.length);
    const focusX = focusOf(players, round);

    const seen = (['reveal', 'ranking'] as const).flatMap(step => {
      const frame = frameOf(players, { ...round, step }, { float, hole, isUnderTexts: false });
      const camera = cameraOn({ step, type: round.type, focusX, frame });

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
      frameOf(players, textRound('oui'), { float: FLOAT, hole: null, isUnderTexts: false }),
    ).toBeNull();
  });
});
