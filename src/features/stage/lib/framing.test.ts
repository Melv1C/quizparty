import { PerspectiveCamera, Vector3 } from 'three';
import { describe, expect, it } from 'vite-plus/test';

import type { AnswerValue } from '@/features/game/lib/answer';
import type { RoundView } from '@/features/game/lib/round-view';
import { choiceRound, numberRound, playerWith, textRound } from '@/features/game/lib/test-round';

import { shotAt } from './camera';
import { FIELD_OF_VIEW, frameOf, placesOf } from './framing';
import { PLATFORM } from './layout';
import { focusOf } from './parts';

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

const viewOf = (step: 'reveal' | 'ranking', { round, answers }: Moment) => {
  const players = answers.map(answer => playerWith(answer, answer === round.rightAnswer ? 100 : 0));
  const focusX = focusOf(players, round);
  const frame = frameOf(players, { ...round, step }, FLOAT);
  const shot = shotAt({ step, type: round.type, focusX, frame }, 5);
  const camera = new PerspectiveCamera(FIELD_OF_VIEW, SCREEN.width / SCREEN.height);

  camera.position.set(...shot.camera);

  camera.lookAt(new Vector3(...shot.target));

  camera.updateMatrixWorld();

  const eyes = placesOf(players, round, FLOAT).map(([x, y, z]) => new Vector3(x, y + EYES, z));

  const seen = eyes.map(eye => {
    const { x, y } = eye.clone().project(camera);

    return { x: ((1 + x) * SCREEN.width) / 2, y: ((1 - y) * SCREEN.height) / 2 };
  });

  return { eyes, seen, camera, focusX };
};

const isBehindRightBlock = (eye: Vector3, camera: PerspectiveCamera, focusX: number) =>
  Array.from({ length: 200 }, (_, index) => camera.position.clone().lerp(eye, index / 200)).some(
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
