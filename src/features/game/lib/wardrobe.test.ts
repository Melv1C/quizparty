import { describe, expect, it } from 'vite-plus/test';

import type { Look } from '@/features/character/lib/look';

import { joinGame, newGame, type Game, type Question } from './engine';
import { startGame } from './round';
import { playerView, tvView } from './views';
import { changeLook } from './wardrobe';

const RED: Look = { colour: 'red', hat: 'crown', face: 'happy' };

const QUESTION: Question = {
  type: 'number',
  text: 'Combien de doigts ?',
  rightAnswer: 10,
  theme: 'Corps',
  funFact: 'Dix.',
};

const gameWith = (names: string[], look = RED) => {
  let game: Game = newGame('4821', 'tv');

  for (const name of names) {
    const joined = joinGame(game, { secret: name, name, look });

    if (typeof joined === 'string') {
      throw new TypeError(`${name} was refused: ${joined}`);
    }

    game = joined;
  }

  return game;
};

const looksOn = (game: Game) => tvView(game, 0).players.map(({ look }) => look);

describe('the looks of the players who join', () => {
  it('keeps the look of a player, except a colour that is already taken', () => {
    const [first, second] = looksOn(gameWith(['Léa', 'Tom']));

    expect(first).toStrictEqual(RED);
    expect(second).toMatchObject({ hat: 'crown', face: 'happy' });
    expect(second?.colour).not.toBe('red');
  });

  it('gives 12 players 12 colours, whatever the one they ask for', () => {
    const names = Array.from({ length: 12 }, (_, i) => `Player ${i + 1}`);
    const colours = looksOn(gameWith(names, { ...RED, colour: 'white' })).map(look => look.colour);

    expect(new Set(colours).size).toBe(12);
  });
});

describe(changeLook, () => {
  it('changes only what the player picked, on the TV and on their phone', () => {
    const game = changeLook(gameWith(['Léa']), { secret: 'Léa', change: { hat: 'chef' } });
    const look = { ...RED, hat: 'chef' };

    expect(looksOn(game)).toStrictEqual([look]);
    expect(playerView(game, 'Léa', 0)).toMatchObject({ look });
  });

  it('refuses a colour that another player has, and gives it once it is free', () => {
    const game = gameWith(['Léa', 'Tom']);

    expect(playerView(game, 'Tom', 0)).toMatchObject({ takenColours: ['red'] });
    expect(changeLook(game, { secret: 'Tom', change: { colour: 'red' } })).toBe(game);

    const freed = changeLook(game, { secret: 'Léa', change: { colour: 'pink' } });
    const swapped = changeLook(freed, { secret: 'Tom', change: { colour: 'red' } });

    expect(looksOn(swapped).map(({ colour }) => colour)).toStrictEqual(['pink', 'red']);
  });

  it('refuses a change once the game has started', () => {
    const game = startGame(gameWith(['Léa', 'Tom']), {
      secret: 'Léa',
      questions: [QUESTION],
      now: 0,
    });

    expect(changeLook(game, { secret: 'Tom', change: { hat: 'chef' } })).toBe(game);
  });
});
