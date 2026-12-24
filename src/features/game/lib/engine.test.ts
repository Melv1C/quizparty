import { describe, expect, it } from 'vite-plus/test';

import { joinGame, newGame, playerView, tvView, type Game } from './engine';

const join = (game: Game, name: string) => {
  const result = joinGame(game, { secret: `secret of ${name}`, name });

  if (typeof result === 'string') {
    throw new TypeError(`${name} was refused: ${result}`);
  }

  return result;
};

const gameWith = (...names: string[]) => {
  let game = newGame('4821');

  for (const name of names) {
    game = join(game, name);
  }

  return game;
};

describe(joinGame, () => {
  it('shows the players on the TV in joining order, without their secrets', () => {
    expect(tvView(gameWith('Léa', '  Tom   Tom '))).toStrictEqual({
      type: 'tv',
      code: '4821',
      players: ['Léa', 'Tom Tom'],
    });
  });

  it('makes the first player the captain', () => {
    const game = gameWith('Léa', 'Tom');

    expect(playerView(game, 'secret of Léa')).toMatchObject({ name: 'Léa', isCaptain: true });
    expect(playerView(game, 'secret of Tom')).toMatchObject({ name: 'Tom', isCaptain: false });
  });

  it('refuses an empty name and a name already used, whatever its capitals', () => {
    const game = gameWith('Léa');

    expect(joinGame(game, { secret: 'new', name: '  ' })).toBe('name-empty');
    expect(joinGame(game, { secret: 'new', name: ' LÉA ' })).toBe('name-taken');
  });

  it('refuses a 13th player', () => {
    const game = gameWith(...Array.from({ length: 12 }, (_, i) => `Player ${i + 1}`));

    expect(joinGame(game, { secret: 'new', name: 'Player 13' })).toBe('game-full');
  });
});
