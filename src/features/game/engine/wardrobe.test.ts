import { describe, expect, it } from 'vite-plus/test';

import type { PickedLook } from '@/features/character/lib/look';
import { send, start } from '@/features/game/engine/test/game';
import { lobbyWith, LOOK } from '@/features/game/engine/test/lobby';
import { MAX_PLAYERS } from '@/features/game/lib/limits';

import type { Game } from './game';
import type { Question } from './question';
import { playerView, tvView } from './views';

const QUESTION: Question = {
  type: 'number',
  text: 'Combien de doigts ?',
  rightAnswer: 10,
  margin: 10,
  theme: 'Corps',
  explanation: 'Dix.',
};

const change = (game: Game, secret: string, picked: PickedLook) =>
  send(game, { type: 'look', change: picked, secret });

const looksOn = (game: Game) => tvView(game, 0).players.map(({ look }) => look);

describe('the looks of the players who join', () => {
  it('keeps the look of a player, except a colour that is already taken', () => {
    const [first, second] = looksOn(lobbyWith(['Léa', 'Tom']));

    expect(first).toStrictEqual(LOOK);
    expect(second).toMatchObject({ hat: 'crown', face: 'happy' });
    expect(second?.colour).not.toBe('red');
  });

  it('gives every player of a full game their own colour, whatever the one they ask for', () => {
    const names = Array.from({ length: MAX_PLAYERS }, (_, i) => `Player ${i + 1}`);

    const colours = looksOn(lobbyWith(names, { ...LOOK, colour: 'white' })).map(
      look => look.colour,
    );

    expect(new Set(colours).size).toBe(MAX_PLAYERS);
  });
});

describe('a change of look', () => {
  it('changes only what the player picked, on the TV and on their phone', () => {
    const game = change(lobbyWith(['Léa']), 'Léa', { hat: 'chef' });
    const look = { ...LOOK, hat: 'chef' };

    expect(looksOn(game)).toStrictEqual([look]);
    expect(playerView(game, 'Léa', 0)).toMatchObject({ look });
  });

  it('refuses a colour that another player has, and gives it once it is free', () => {
    const game = lobbyWith(['Léa', 'Tom']);

    expect(playerView(game, 'Tom', 0)).toMatchObject({ takenColours: ['red'] });
    expect(change(game, 'Tom', { colour: 'red' })).toBe(game);

    const freed = change(game, 'Léa', { colour: 'pink' });
    const swapped = change(freed, 'Tom', { colour: 'red' });

    expect(looksOn(swapped).map(({ colour }) => colour)).toStrictEqual(['pink', 'red']);
  });

  it('refuses a change once the game has started', () => {
    const game = start(lobbyWith(['Léa', 'Tom']), [QUESTION]);

    expect(change(game, 'Tom', { hat: 'chef' })).toBe(game);
  });
});
