import { describe, expect, it } from 'vite-plus/test';

import type { Game } from '@/features/game/engine/game';
import type { Question } from '@/features/game/engine/question';
import { answer, start, waitForSteps } from '@/features/game/engine/test/game';
import { join, lobbyWith } from '@/features/game/engine/test/lobby';
import { playerView } from '@/features/game/engine/views';
import type { PlayerView } from '@/features/game/lib/screen-view';
import {
  lastPulses,
  MISS,
  START,
  vibrationBetween,
  WIN,
} from '@/features/game/lib/vibration/vibration';

const QUESTIONS: Question[] = ['Question 1', 'Question 2'].map(text => ({
  type: 'choice',
  text,
  choices: ['Gand', 'Liège', 'Bruxelles', 'Namur'],
  rightAnswer: 2,
  theme: 'Géographie',
  explanation: 'Bruxelles a 19 communes.',
}));

const lobby = lobbyWith(['Léa', 'Tom']);

const question = start(lobby, QUESTIONS);

const answered = answer(question, ['Léa', 2]);

const viewOf = (game: Game, name: string) => playerView(game, name, 0) as PlayerView;

const feel = (before: Game, after: Game, name = 'Léa') =>
  vibrationBetween(viewOf(before, name), viewOf(after, name));

describe('the vibration of a phone', () => {
  it('announces each question once', () => {
    const ranking = waitForSteps(question, 4);

    expect(feel(lobby, question)).toBe(START);

    expect(feel(question, answered)).toBeNull();

    expect(feel(ranking, waitForSteps(ranking))).toBe(START);
  });

  it('announces the question that follows a skipped one', () => {
    const second = start(lobby, QUESTIONS.slice(1));

    expect(feel(question, second)).toBe(START);
  });

  it('tells each player their result at the reveal, not while the others fall', () => {
    const run = waitForSteps(answered);
    const fall = waitForSteps(run);

    expect(feel(answered, run)).toBeNull();

    expect(feel(run, fall)).toBeNull();

    expect(feel(fall, waitForSteps(fall))).toBe(WIN);

    expect(feel(fall, waitForSteps(fall), 'Tom')).toBe(MISS);
  });

  it('leaves a latecomer alone until their first question', () => {
    const late = join(question, 'Zoé');
    const fall = waitForSteps(late, 2);

    expect(feel(fall, waitForSteps(fall), 'Zoé')).toBeNull();
  });

  it('pulses in each of the last three seconds that remain', () => {
    expect(lastPulses(20_000)).toStrictEqual([17_000, 18_000, 19_000]);

    expect(lastPulses(2500)).toStrictEqual([500, 1500]);
  });
});
