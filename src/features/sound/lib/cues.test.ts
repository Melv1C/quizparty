import { describe, expect, it } from 'vite-plus/test';

import { newGame, type Game } from '@/features/game/engine/game';
import type { Question } from '@/features/game/engine/question';
import { answer, send, start, waitForSteps } from '@/features/game/engine/test-game';
import { join, lobbyWith } from '@/features/game/engine/test-lobby';
import { tvView } from '@/features/game/engine/views';

import { cuesBetween, musicOf } from './cues';

const QUESTION: Question = {
  type: 'text',
  text: 'Quelle est la capitale de la Wallonie ?',
  rightAnswer: 'Namur',
  variants: [],
  theme: 'Géographie',
  funFact: 'Le Parlement wallon y siège.',
};

const lobby = lobbyWith(['Léa', 'Tom']);

const question = start(lobby, [QUESTION]);

const hear = (before: Game, after: Game) => cuesBetween(tvView(before, 0), tvView(after, 0));

const musicIn = (game: Game) => musicOf(tvView(game, 0));

describe('the sounds of the TV', () => {
  it('greets a player who joins, not one who leaves', () => {
    const empty = newGame('4821', 'tv', true);

    expect(hear(empty, join(empty, 'Léa'))).toStrictEqual(['join']);

    expect(hear(join(empty, 'Léa'), empty)).toStrictEqual([]);
  });

  it('marks the first answer of each player, not a change of mind', () => {
    const answered = answer(question, ['Léa', 'Liège']);

    expect(hear(question, answered)).toStrictEqual(['answer']);

    expect(hear(answered, answer(answered, ['Léa', 'Namur']))).toStrictEqual([]);
  });

  it('follows the round, from the run to the podium', () => {
    const run = waitForSteps(answer(question, ['Léa', 'Namur']));
    const reveal = waitForSteps(run);

    expect(hear(question, run)).toStrictEqual(['run']);

    expect(hear(run, reveal)).toStrictEqual(['fall-toy-box', 'right']);

    expect(hear(reveal, reveal)).toStrictEqual([]);

    expect(hear(reveal, waitForSteps(reveal))).toStrictEqual(['podium']);
  });

  it('makes the fall sound like the world of the game', () => {
    const picked = send(lobby, { type: 'world', world: 'volcano' });
    const run = waitForSteps(start(picked, [QUESTION]));

    expect(hear(run, waitForSteps(run))).toStrictEqual(['fall-volcano']);
  });

  it('goes from the reveal to the ranking when questions remain', () => {
    const questions = [QUESTION, { ...QUESTION, text: 'Et celle de la Flandre ?' }];
    const reveal = waitForSteps(start(lobby, questions), 2);

    expect(hear(reveal, waitForSteps(reveal))).toStrictEqual(['ranking']);
  });

  it('celebrates only when someone is right, also after a correction', () => {
    const run = waitForSteps(answer(question, ['Léa', 'La ville de la citadelle']));
    const reveal = waitForSteps(run);

    expect(hear(run, reveal)).toStrictEqual(['fall-toy-box']);

    const accepted = send(reveal, { type: 'accept', answer: 'La ville de la citadelle' });

    expect(hear(reveal, accepted)).toStrictEqual(['right']);
  });

  it('plays music in the lobby and during the countdown only', () => {
    const run = waitForSteps(question);

    expect([lobby, question, run, waitForSteps(run)].map(game => musicIn(game))).toStrictEqual([
      'lobby',
      'countdown',
      null,
      null,
    ]);
  });
});
