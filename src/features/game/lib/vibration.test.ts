import { describe, expect, it } from 'vite-plus/test';

import { joinGame, newGame, type Game, type Question } from './engine';
import type { ServerMessage } from './messages';
import { answerQuestion, moveOn, startGame } from './round';
import { lastPulses, MISS, START, vibrationBetween, WIN } from './vibration';
import { playerView } from './views';

const QUESTIONS: Question[] = ['Question 1', 'Question 2'].map(text => ({
  type: 'choice',
  text,
  choices: ['Gand', 'Liège', 'Bruxelles', 'Namur'],
  rightAnswer: 2,
  theme: 'Géographie',
  funFact: 'Bruxelles a 19 communes.',
}));

const join = (game: Game, name: string) =>
  joinGame(game, {
    secret: name,
    name,
    look: { colour: 'red', hat: 'crown', face: 'happy' },
  }) as Game;

const lobby = join(join(newGame('4821', 'tv'), 'Léa'), 'Tom');

const question = startGame(lobby, { secret: 'Léa', questions: QUESTIONS, now: 0 });

const advance = (game: Game) =>
  moveOn(game, { now: game.round?.endsAt ?? 0, connected: new Set(['Léa', 'Tom']) });

const answered = answerQuestion(question, { secret: 'Léa', answer: 2, now: 0 });

const viewOf = (game: Game, name: string) =>
  playerView(game, name, 0) as Extract<ServerMessage, { type: 'player' }>;

const feel = (before: Game, after: Game, name = 'Léa') =>
  vibrationBetween(viewOf(before, name), viewOf(after, name));

describe('the vibration of a phone', () => {
  it('announces each question once', () => {
    const ranking = advance(advance(advance(question)));

    expect(feel(lobby, question)).toBe(START);

    expect(feel(question, answered)).toBeNull();

    expect(feel(ranking, advance(ranking))).toBe(START);
  });

  it('announces the question that follows a skipped one', () => {
    const second = startGame(lobby, { secret: 'Léa', questions: QUESTIONS.slice(1), now: 0 });

    expect(feel(question, second)).toBe(START);
  });

  it('tells each player their result at the reveal', () => {
    const run = advance(answered);

    expect(feel(answered, run)).toBeNull();

    expect(feel(run, advance(run))).toBe(WIN);

    expect(feel(run, advance(run), 'Tom')).toBe(MISS);
  });

  it('leaves a latecomer alone until their first question', () => {
    const late = join(question, 'Zoé');
    const run = advance(late);

    expect(feel(run, advance(run), 'Zoé')).toBeNull();
  });

  it('pulses in each of the last three seconds that remain', () => {
    expect(lastPulses(20_000)).toStrictEqual([17_000, 18_000, 19_000]);

    expect(lastPulses(2500)).toStrictEqual([500, 1500]);
  });
});
