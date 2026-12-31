import { describe, expect, it } from 'vite-plus/test';

import { answer, send, start, waitForSteps } from '@/features/game/engine/test/game';
import { join, lobbyWith } from '@/features/game/engine/test/lobby';

import type { PlayMessage } from './play';
import type { Question } from './question';
import { playerView } from './views';

const QUESTION: Question = {
  type: 'choice',
  text: 'Quelle est la capitale de la Belgique ?',
  choices: ['Gand', 'Liège', 'Bruxelles', 'Namur'],
  rightAnswer: 2,
  theme: 'Géographie',
  explanation: 'Bruxelles a 19 communes.',
};

const REPORT: PlayMessage = { type: 'report', reason: 'wrong-answer' };

const asked = () => answer(start(lobbyWith(['Léa', 'Tom']), [QUESTION, QUESTION]), ['Léa', 2]);

const running = () => waitForSteps(asked());

describe('a report', () => {
  it('opens at the reveal, not before', () => {
    const falling = waitForSteps(running());
    const revealed = waitForSteps(falling);

    for (const game of [asked(), running(), falling]) {
      expect(send(game, REPORT)).toBe(game);
      expect(playerView(game, 'Léa', 0)).toMatchObject({ report: null });
    }

    expect(playerView(revealed, 'Léa', 0)).toMatchObject({ report: 'open' });
    expect(playerView(send(revealed, REPORT), 'Léa', 0)).toMatchObject({ report: 'sent' });
  });

  it('counts once for each player, with or without an answer', () => {
    const revealed = waitForSteps(running(), 2);
    const reported = send(revealed, REPORT);

    expect(send(reported, { type: 'report', reason: 'outdated' })).toBe(reported);
    expect(playerView(reported, 'Tom', 0)).toMatchObject({ answer: null, report: 'open' });

    const both = send(reported, { ...REPORT, secret: 'Tom' });

    expect(playerView(both, 'Tom', 0)).toMatchObject({ report: 'sent' });
  });

  it('stays open at the ranking and on the podium, and starts again with each question', () => {
    const reported = send(waitForSteps(running(), 2), REPORT);
    const ranking = waitForSteps(reported);

    expect(playerView(ranking, 'Léa', 0)).toMatchObject({
      round: { step: 'ranking' },
      report: 'sent',
    });

    expect(playerView(ranking, 'Tom', 0)).toMatchObject({ report: 'open' });

    const next = waitForSteps(ranking);

    expect(playerView(next, 'Léa', 0)).toMatchObject({
      round: { step: 'question' },
      report: null,
    });

    expect(playerView(waitForSteps(next, 4), 'Léa', 0)).toMatchObject({
      round: { step: 'podium' },
      report: 'open',
    });
  });

  it('is not for a player who joined too late for the question', () => {
    const late = waitForSteps(join(running(), 'Max'), 2);

    expect(playerView(late, 'Max', 0)).toMatchObject({ isWaiting: true, report: null });
    expect(send(late, { ...REPORT, secret: 'Max' })).toBe(late);
  });
});
