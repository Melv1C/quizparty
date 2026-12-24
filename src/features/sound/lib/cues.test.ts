import { describe, expect, it } from 'vite-plus/test';

import { acceptAnswer } from '@/features/game/lib/captain';
import { joinGame, newGame, type Game, type Question } from '@/features/game/lib/engine';
import { answerQuestion, moveOn, startGame } from '@/features/game/lib/round';
import { tvView } from '@/features/game/lib/views';

import { cuesBetween, musicOf } from './cues';

const QUESTION: Question = {
  type: 'text',
  text: 'Quelle est la capitale de la Wallonie ?',
  rightAnswer: 'Namur',
  variants: [],
  theme: 'Géographie',
  funFact: 'Le Parlement wallon y siège.',
};

const join = (game: Game, name: string) =>
  joinGame(game, {
    secret: name,
    name,
    look: { colour: 'red', hat: 'crown', face: 'happy' },
  }) as Game;

const lobby = join(join(newGame('4821', 'tv'), 'Léa'), 'Tom');

const question = startGame(lobby, { secret: 'Léa', questions: [QUESTION], now: 0 });

const answer = (game: Game, secret: string, text: string) =>
  answerQuestion(game, { secret, answer: text, now: 0 });

const advance = (game: Game) =>
  moveOn(game, { now: game.round?.endsAt ?? 0, connected: new Set(['Léa', 'Tom']) });

const hear = (before: Game, after: Game) => cuesBetween(tvView(before, 0), tvView(after, 0));

const musicIn = (game: Game) => musicOf(tvView(game, 0));

describe('the sounds of the TV', () => {
  it('greets a player who joins, not one who leaves', () => {
    const empty = newGame('4821', 'tv');

    expect(hear(empty, join(empty, 'Léa'))).toStrictEqual(['join']);

    expect(hear(join(empty, 'Léa'), empty)).toStrictEqual([]);
  });

  it('marks the first answer of each player, not a change of mind', () => {
    const answered = answer(question, 'Léa', 'Liège');

    expect(hear(question, answered)).toStrictEqual(['answer']);

    expect(hear(answered, answer(answered, 'Léa', 'Namur'))).toStrictEqual([]);
  });

  it('follows the round, from the run to the podium', () => {
    const run = advance(answer(question, 'Léa', 'Namur'));
    const reveal = advance(run);

    expect(hear(question, run)).toStrictEqual(['run']);

    expect(hear(run, reveal)).toStrictEqual(['fall', 'right']);

    expect(hear(reveal, reveal)).toStrictEqual([]);

    expect(hear(reveal, advance(reveal))).toStrictEqual(['podium']);
  });

  it('goes from the reveal to the ranking when questions remain', () => {
    const questions = [QUESTION, { ...QUESTION, text: 'Et celle de la Flandre ?' }];
    const reveal = advance(advance(startGame(lobby, { secret: 'Léa', questions, now: 0 })));

    expect(hear(reveal, advance(reveal))).toStrictEqual(['ranking']);
  });

  it('celebrates only when someone is right, also after a correction', () => {
    const run = advance(answer(question, 'Léa', 'La ville de la citadelle'));
    const reveal = advance(run);

    expect(hear(run, reveal)).toStrictEqual(['fall']);

    const accepted = acceptAnswer(reveal, { secret: 'Léa', answer: 'La ville de la citadelle' });

    expect(hear(reveal, accepted)).toStrictEqual(['right']);
  });

  it('plays music in the lobby and during the countdown only', () => {
    const run = advance(question);

    expect([lobby, question, run, advance(run)].map(game => musicIn(game))).toStrictEqual([
      'lobby',
      'countdown',
      null,
      null,
    ]);
  });
});
