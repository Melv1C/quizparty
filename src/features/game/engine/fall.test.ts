import { describe, expect, it } from 'vite-plus/test';

import { answer, start, waitForSteps } from '@/features/game/engine/test/game';
import { lobbyWith } from '@/features/game/engine/test/lobby';

import type { Question } from './question';
import { playerView, remoteView, tvView } from './views';

const QUESTION = {
  text: 'Question',
  theme: 'Culture générale',
  explanation: 'Une explication.',
} as const;

const QUESTIONS: Question[] = [
  { ...QUESTION, type: 'choice', choices: ['Vrai', 'Faux'], rightAnswer: 1 },
  { ...QUESTION, type: 'choice', choices: ['A', 'B', 'C', 'D'], rightAnswer: 1 },
  { ...QUESTION, type: 'number', rightAnswer: 1, margin: 10 },
];

describe('the fall', () => {
  it.each(QUESTIONS.map((question, i) => ({ question, time: [1900, 3000, 2750][i] })))(
    'tells nothing to the phones in front of the TV during its $time ms',
    ({ question, time }) => {
      const asked = start(lobbyWith(['Léa', 'Tom']), [question, question]);
      const game = waitForSteps(answer(asked, ['Léa', 1]), 2);
      const now = Number(game.round?.beganAt);
      const [tv, phone] = [tvView(game, now), playerView(game, 'Léa', now)];

      expect(phone).toMatchObject({
        gain: 0,
        points: 0,
        canReact: false,
        round: { step: 'fall', timeLeft: time, rightAnswer: null, explanation: null },
      });

      expect(tv.round).toMatchObject({ step: 'fall', rightAnswer: 1 });

      expect(remoteView(game, 'Léa', now)).toStrictEqual({
        ...phone,
        round: tv.round,
        stage: { world: tv.world, players: tv.players },
      });
    },
  );
});
