import { Vector3 } from 'three';
import { describe, expect, it } from 'vite-plus/test';

import { bluffRound, playerWith } from '@/features/game/lib/test-round';
import { AMBIENCES } from '@/features/stage/lib/ambience';
import { holeOf, type Hole } from '@/features/stage/lib/fall/hole';
import { orbitAt } from '@/features/stage/lib/fall/orbit';
import { frameOf } from '@/features/stage/lib/framing';
import { focusOf } from '@/features/stage/lib/parts';
import { cameraOn, onScreen, SCREEN } from '@/features/stage/lib/render/test-camera';

import { blocksOf } from './blocks';
import { playOnProposals } from './parts';

const HEAD = 2.9;
const EYES = 1.75;
const BOARD_FOOT = 2.2;

const SIZES = [
  { players: 2, proposals: 4 },
  { players: 6, proposals: 7 },
  { players: 12, proposals: 13 },
];

const WORLDS = ['toy-box', 'space'] as const;
const VOTES = ['everywhere', 'the truth'] as const;

const GAMES = SIZES.flatMap(({ players, proposals }) =>
  [0, Math.ceil(proposals / 2) - 1, proposals - 1].flatMap(truth =>
    WORLDS.flatMap(world => VOTES.map(votes => ({ players, proposals, truth, world, votes }))),
  ),
);

type Game = (typeof GAMES)[number];

type Step = 'vote' | 'run' | 'fall' | 'reveal' | 'ranking';

const aroundOf = (hole: Hole, float: number) =>
  Array.from({ length: 24 }, (_, index) => {
    const { x, z } = orbitAt(hole, index / 24);

    return new Vector3(x, float + EYES, z);
  });

const playIn = (
  { world, players: count, proposals, truth, votes }: Game,
  step: Step,
  isUnderTexts = true,
) => {
  const { float, tower } = AMBIENCES[world];
  const texts = Array.from({ length: proposals }, (_, index) => `Proposition ${index}`);
  const round = { ...bluffRound(texts, truth), step };

  const players = Array.from({ length: count }, (_, index) =>
    playerWith(votes === 'the truth' ? truth : index % proposals),
  );

  const hole = tower === null ? holeOf(round, count) : null;
  const frame = frameOf(players, round, { float, hole, isUnderTexts });
  const camera = cameraOn({ step, type: 'bluff', focusX: focusOf(players, round), frame });
  const partOf = playOnProposals(players, round);

  const boards = blocksOf(proposals).flatMap(({ x, z, top, size: [width, depth] }) =>
    [-1, 1].map(side => new Vector3(x + (side * width) / 2, top - BOARD_FOOT, z + depth / 2)),
  );

  const heads = players.map((_, index) => {
    const {
      target: [x, z],
      rise = 0,
    } = partOf(index);

    return new Vector3(x, rise + HEAD, z);
  });

  const fallen = players.flatMap((_, index) => {
    const { afloat } = partOf(index);

    return afloat === undefined ? [] : [new Vector3(afloat[0], float + EYES, afloat[1])];
  });

  const winners = players.flatMap(({ answer }, index) => (answer === truth ? [index] : []));

  return {
    camera,
    boards,
    heads,
    winners: winners.flatMap(index => heads[index] ?? []),
    fallen: hole === null || fallen.length === 0 ? fallen : aroundOf(hole, float),
  };
};

const edgesOf = (points: Vector3[], camera: ReturnType<typeof cameraOn>) => {
  const seen = points.map(point => onScreen(point, camera));
  const [xs, ys] = [seen.map(({ x }) => x), seen.map(({ y }) => y)];

  return {
    left: Math.min(...xs),
    right: Math.max(...xs),
    top: Math.min(...ys),
    bottom: Math.max(...ys),
  };
};

describe('the TV shows a whole bluff', () => {
  it.each(GAMES)(
    'from the run to the last fall, without a move: $players on $votes, truth $truth, $world',
    game => {
      const { camera, boards, heads } = playIn(game, 'run');
      const { left, right, top, bottom } = edgesOf([...boards, ...heads], camera);

      expect(Math.min(left, SCREEN.width - right)).toBeGreaterThan(30);

      expect(top).toBeGreaterThan(125);

      expect(bottom).toBeLessThan(SCREEN.height - 40);

      expect(playIn(game, 'fall').camera.matrixWorld).toStrictEqual(camera.matrixWorld);
    },
  );

  it.each(GAMES)(
    'between the texts of the result: $players on $votes, truth $truth, $world',
    game => {
      const { camera, boards, winners, fallen } = playIn(game, 'reveal');
      const { left, right, top, bottom } = edgesOf([...boards, ...winners, ...fallen], camera);

      expect(Math.min(left, SCREEN.width - right)).toBeGreaterThan(30);

      expect(top).toBeGreaterThan(125);

      expect(bottom).toBeLessThan(870);
    },
  );

  it.each(GAMES)('beside the ranking: $players on $votes, truth $truth, $world', game => {
    const { camera, winners, fallen } = playIn(game, 'ranking');
    const { left, right, top, bottom } = edgesOf([...winners, ...fallen], camera);

    expect(left).toBeGreaterThan(SCREEN.width * 0.4 + 30);

    expect(right).toBeLessThan(SCREEN.width - 30);

    expect(top).toBeGreaterThan(80);

    expect(bottom).toBeLessThan(SCREEN.height - 50);
  });
});

describe('a remote player', () => {
  it.each(GAMES)('sees every board: $players on $votes, truth $truth, $world', game => {
    const seen = (['run', 'fall', 'reveal'] as const).flatMap(step => {
      const { camera, boards } = playIn(game, step, false);

      return boards.map(board => board.project(camera));
    });

    expect(Math.max(...seen.flatMap(({ x, y }) => [Math.abs(x), Math.abs(y)]))).toBeLessThan(1);
  });
});
