import { describe, expect, it } from 'vite-plus/test';

import { send, start, waitForSteps } from '@/features/game/engine/test/game';
import { lobbyWith } from '@/features/game/engine/test/lobby';
import type { WorldChoice } from '@/features/game/lib/worlds';

import type { Game } from './game';
import type { Question } from './question';
import { playerView, tvView } from './views';

const QUESTIONS: Question[] = [
  {
    type: 'number',
    text: 'Question',
    rightAnswer: 10,
    margin: 10,
    theme: 'Géographie',
    explanation: 'Dix.',
  },
];

const lobby = () => lobbyWith(['Léa', 'Tom']);

const pick = (game: Game, world: WorldChoice, secret = 'Léa') =>
  send(game, { type: 'world', world, secret });

const worldOf = (game: Game) => tvView(game, 0).world;

const play = (game: Game) => waitForSteps(start(game, QUESTIONS), 4);

const nextWorldOf = (game: Game) => worldOf(start(game, QUESTIONS));

describe('the world of a game', () => {
  it('is a surprise until the captain picks one, which the TV shows at once', () => {
    const picked = pick(lobby(), 'volcano');

    expect(playerView(lobby(), 'Léa', 0)).toMatchObject({ pickedWorld: 'surprise' });
    expect(playerView(picked, 'Léa', 0)).toMatchObject({ pickedWorld: 'volcano' });
    expect(worldOf(picked)).toBe('volcano');
    expect(nextWorldOf(picked)).toBe('volcano');
  });

  it('is only for the captain to pick', () => {
    const game = lobby();

    expect(pick(game, 'volcano', 'Tom')).toBe(game);
  });

  it('cannot change during a game, but can on the podium', () => {
    const asked = start(pick(lobby(), 'volcano'), QUESTIONS);

    const podium = waitForSteps(asked, 4);

    expect(pick(asked, 'toy-box')).toBe(asked);
    expect(worldOf(pick(podium, 'toy-box'))).toBe('toy-box');
  });

  it('stays the same from game to game once picked', () => {
    const picked = pick(lobby(), 'volcano');

    expect(nextWorldOf(play(picked))).toBe('volcano');
  });

  it('is never twice the same in a row when it is a surprise', () => {
    const first = play(pick(lobby(), 'toy-box'));
    const lookedElsewhere = pick(pick(first, 'volcano'), 'surprise');

    expect(nextWorldOf(lookedElsewhere)).toBe('volcano');
    expect(nextWorldOf(play(lookedElsewhere))).toBe('toy-box');
  });
});
