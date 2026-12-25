import { describe, expect, it, vi } from 'vite-plus/test';

import type { TvView } from '@/features/game/lib/screen-view';

import { answerOn, secretOn, startHub } from './hub-screens';

const startMixedGame = () => {
  const { openTv, openPhone, openRemote, wait } = startHub();
  const tv = openTv();
  const [phone, remote] = [openPhone(tv.code), openRemote(tv.code)];

  phone.send({ type: 'join', name: 'Léa', look: {}, isRemote: false });

  remote.send({ type: 'join', name: 'Tom', look: {}, isRemote: true });

  return { tv, phone, remote, openPhone, openRemote, wait };
};

describe('a remote player of a Hub', () => {
  it('sees what the TV shows at each step, without its secret, and the phone does not', () => {
    vi.useFakeTimers();

    const { tv, phone, remote, wait } = startMixedGame();

    const expectSameStage = (expectedRound: object | null) => {
      const { world, players, round } = tv.shows() as TvView;

      expect(tv.shows()).toMatchObject({ round: expectedRound });
      expect(remote.shows()).toMatchObject({ type: 'player', stage: { world, players }, round });
      expect(JSON.stringify(remote.shows())).not.toContain(tv.secret);
      expect(phone.shows()).not.toHaveProperty('stage');
    };

    expectSameStage(null);

    phone.send({ type: 'start', length: 10 });

    expectSameStage({ step: 'question' });

    phone.send({ type: 'answer', answer: answerOn(phone.shows()) });

    remote.send({ type: 'answer', answer: answerOn(remote.shows()) });

    expectSameStage({ step: 'run' });

    wait(5000);

    expectSameStage({ step: 'reveal' });

    wait(12_000);

    expectSameStage({ step: 'ranking' });
  });

  it('gets no answer but their own before the characters move', () => {
    const { phone, remote } = startMixedGame();

    phone.send({ type: 'start', length: 10 });

    phone.send({ type: 'answer', answer: answerOn(phone.shows()) });

    expect(remote.shows()).toMatchObject({
      answer: null,
      round: { step: 'question', rightAnswer: null, funFact: null },
      stage: {
        players: [
          { hasAnswered: true, answer: null, gain: 0 },
          { hasAnswered: false, answer: null, gain: 0 },
        ],
      },
    });
  });

  it('comes back remote with their answer, or in front of the TV when they say so', () => {
    const { tv, phone, remote, openPhone, openRemote } = startMixedGame();

    phone.send({ type: 'start', length: 10 });

    const answer = answerOn(remote.shows());

    remote.send({ type: 'answer', answer });

    const secret = secretOn(remote.shows());

    remote.close();

    const back = openRemote(tv.code, secret);

    expect(back.shows()).toMatchObject({ name: 'Tom', answer, stage: { players: [{}, {}] } });

    back.close();

    expect(openPhone(tv.code, secret).shows()).not.toHaveProperty('stage');
  });
});
