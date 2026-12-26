import { describe, expect, it, vi } from 'vite-plus/test';

import { answerOn, secretOn, startHub, timeLeftOn } from './hub-screens';

const DANCING = { gesture: { gesture: 'dance' } };

const startMixedReveal = () => {
  vi.useFakeTimers();

  const { openTv, openPhone, openRemote, wait } = startHub();
  const tv = openTv();
  const [phone, remote] = [openPhone(tv.code), openRemote(tv.code)];

  phone.send({ type: 'join', name: 'Léa', look: {}, isRemote: false });

  remote.send({ type: 'join', name: 'Tom', look: {}, isRemote: true });

  phone.send({ type: 'start', length: 10 });

  for (const player of [phone, remote]) {
    player.send({ type: 'answer', answer: answerOn(player.shows()) });
  }

  for (const step of ['run', 'fall']) {
    expect(tv.shows()).toMatchObject({ round: { step } });

    wait(timeLeftOn(tv.shows()));
  }

  return { tv, phone, remote, openRemote, wait };
};

describe('the reactions on a Hub', () => {
  it('open by themselves on every screen of a player', () => {
    const { phone, remote, wait } = startMixedReveal();

    for (const screen of [phone, remote]) {
      expect(screen.shows()).toMatchObject({ round: { step: 'reveal' }, canReact: false });
    }

    wait(1000);

    for (const screen of [phone, remote]) {
      expect(screen.shows()).toMatchObject({ round: { step: 'reveal' }, canReact: true });
    }
  });

  it('go to the TV and to the remote players, but only their own to a phone in front of the TV', () => {
    const { tv, phone, remote, wait } = startMixedReveal();

    wait(1000);

    remote.send({ type: 'gesture', gesture: 'dance' });

    expect(tv.shows()).toMatchObject({ players: [{ gesture: null }, DANCING] });
    expect(remote.shows()).toMatchObject({ ...DANCING, stage: { players: [{}, DANCING] } });
    expect(JSON.stringify(phone.shows())).not.toContain('dance');

    phone.send({ type: 'gesture', gesture: 'cry' });

    expect(phone.shows()).toMatchObject({ gesture: { gesture: 'cry' } });

    expect(remote.shows()).toMatchObject({
      stage: { players: [{ gesture: { gesture: 'cry' } }, {}] },
    });
  });

  it('end by themselves, and a screen that comes back does not play them again', () => {
    const { tv, remote, openRemote, wait } = startMixedReveal();

    wait(1000);

    const secret = secretOn(remote.shows());

    remote.send({ type: 'gesture', gesture: 'dance' });

    remote.close();

    wait(1000);

    const back = openRemote(tv.code, secret);

    expect(back.shows()).toMatchObject({ gesture: { gesture: 'dance', timeLeft: 1400 } });

    wait(1400);

    expect(back.shows()).toMatchObject({
      gesture: null,
      stage: { players: [{}, { gesture: null }] },
    });

    expect(tv.shows()).toMatchObject({ players: [{}, { gesture: null }] });
  });
});
