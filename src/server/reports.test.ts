import { describe, expect, it, vi } from 'vite-plus/test';

import { answerOn, startHub, timeLeftOn } from './hub-screens';
import { QUESTIONS } from './questions';

describe('the reports on a Hub', () => {
  it('pass on the question with the answer of the player, once', () => {
    vi.useFakeTimers();

    const { openTv, openPhone, wait, reports } = startHub();
    const tv = openTv();
    const [captain, second] = [openPhone(tv.code), openPhone(tv.code)];

    captain.send({ type: 'join', name: 'Léa', look: {} });

    second.send({ type: 'join', name: 'Tom', look: {} });

    captain.send({ type: 'start', length: 10 });

    const answer = answerOn(second.shows());

    second.send({ type: 'answer', answer });

    second.send({ type: 'report', reason: 'outdated' });

    expect(reports).toStrictEqual([]);

    for (const step of ['question', 'run', 'fall']) {
      expect(tv.shows()).toMatchObject({ round: { step } });

      wait(timeLeftOn(tv.shows()));
    }

    second.send({ type: 'report', reason: 'outdated' });

    second.send({ type: 'report', reason: 'wrong-answer' });

    captain.send({ type: 'report', reason: 'wrong-fact' });

    const question = QUESTIONS.find(({ text }) => JSON.stringify(tv.shows()).includes(text));

    expect(reports).toStrictEqual([
      { question, reason: 'outdated', answer },
      { question, reason: 'wrong-fact', answer: null },
    ]);
  });
});
