import { describe, expect, it, vi } from 'vite-plus/test';

import type { Question } from '@/features/game/engine/question';

import { secretOn, startHub, timeLeftOn } from './hub-screens';

const ANY = { theme: 'Géographie', explanation: 'Une explication.' };

const CHOICE: Question = {
  ...ANY,
  type: 'choice',
  text: 'Un choix ?',
  choices: ['Vrai', 'Faux'],
  rightAnswer: 0,
};

const NUMBER: Question = { ...ANY, type: 'number', text: 'Combien ?', rightAnswer: 0, margin: 10 };

const TEXT: Question = {
  ...ANY,
  type: 'text',
  text: 'Quel mot ?',
  rightAnswer: 'Bonjour',
  variants: [],
};

const openLobby = (question: Question = CHOICE) => {
  vi.useFakeTimers();

  const hub = startHub([question]);
  const tv = hub.openTv();
  const [captain, second] = [hub.openPhone(tv.code), hub.openRemote(tv.code)];

  captain.send({ type: 'join', name: 'Léa', look: {} });

  second.send({ type: 'join', name: 'Tom', look: {}, isRemote: true });

  const pick = (pace: string, screen = captain) => {
    screen.send({ type: 'settings', change: { pace } });
  };

  const start = () => {
    captain.send({ type: 'start', length: 10 });
  };

  return { ...hub, tv, captain, second, pick, start };
};

describe('the pace of a game', () => {
  it.each([
    { pace: 'fast', question: CHOICE, seconds: 10 },
    { pace: 'fast', question: NUMBER, seconds: 20 },
    { pace: 'fast', question: TEXT, seconds: 20 },
    { pace: 'normal', question: CHOICE, seconds: 20 },
    { pace: 'normal', question: NUMBER, seconds: 30 },
    { pace: 'normal', question: TEXT, seconds: 30 },
    { pace: 'relaxed', question: CHOICE, seconds: 30 },
    { pace: 'relaxed', question: NUMBER, seconds: 45 },
    { pace: 'relaxed', question: TEXT, seconds: 45 },
  ])(
    'gives $seconds seconds to a $question.type when it is $pace',
    ({ pace, question, seconds }) => {
      const { tv, captain, second, pick, start, wait } = openLobby(question);
      const time = seconds * 1000;

      pick(pace);

      start();

      for (const screen of [tv, captain, second]) {
        expect(screen.shows()).toMatchObject({ round: { timeLeft: time, fullTime: time } });
      }

      wait(time - 1);

      expect(tv.shows()).toMatchObject({ round: { step: 'question' } });

      wait(1);

      expect(tv.shows()).toMatchObject({ round: { step: 'run' } });
    },
  );

  it('never changes the speed bonus', () => {
    const results = ['fast', 'normal', 'relaxed'].map(pace => {
      const { tv, captain, pick, start, wait } = openLobby();

      pick(pace);

      start();

      wait(timeLeftOn(tv.shows()) / 2);

      captain.send({ type: 'answer', answer: 0 });

      wait(timeLeftOn(tv.shows()));

      wait(20_000);

      return tv.shows();
    });

    const result = { players: [{ gain: 250 }, { gain: 0 }] };

    expect(results).toMatchObject([result, result, result]);
  });

  it('is normal until the captain picks another one, which only they see', () => {
    const { tv, captain, second, pick } = openLobby();

    expect(captain.shows()).toMatchObject({ captain: { settings: { pace: 'normal' } } });

    pick('fast', second);

    pick('endless');

    expect(captain.shows()).toMatchObject({ captain: { settings: { pace: 'normal' } } });

    pick('fast');

    expect(captain.shows()).toMatchObject({ captain: { settings: { pace: 'fast' } } });
    expect(second.shows()).toMatchObject({ captain: null });
    expect(tv.shows()).not.toHaveProperty('captain');
  });

  it('cannot change during a game, but can on the podium', () => {
    const { tv, captain, pick, start, wait } = openLobby();

    start();

    pick('fast');

    expect(captain.shows()).toMatchObject({ captain: { settings: { pace: 'normal' } } });

    wait(60_000);

    expect(tv.shows()).toMatchObject({ round: { step: 'podium' } });

    pick('fast');

    expect(captain.shows()).toMatchObject({ captain: { settings: { pace: 'fast' } } });
  });

  it('stays after a stopped game', () => {
    const { captain, pick, start } = openLobby();

    pick('relaxed');

    start();

    captain.send({ type: 'stop' });

    expect(captain.shows()).toMatchObject({
      round: null,
      captain: { settings: { pace: 'relaxed' } },
    });
  });

  it('stays after a game, a reload and with a new captain', () => {
    const { tv, captain, second, pick, start, wait, openPhone } = openLobby();

    const kept = {
      round: { step: 'podium' },
      captain: { settings: { pace: 'relaxed' } },
    };

    pick('relaxed');

    start();

    wait(60_000);

    expect(captain.shows()).toMatchObject(kept);

    const secret = secretOn(captain.shows());

    captain.close();

    const back = openPhone(tv.code, secret);

    expect(back.shows()).toMatchObject(kept);

    back.send({ type: 'leave' });

    expect(second.shows()).toMatchObject(kept);
  });
});

describe('the difficulty of a game', () => {
  it('is mixed until the captain picks a level, which disables no length', () => {
    vi.useFakeTimers();

    const hub = startHub(Array.from({ length: 10 }, (_, i) => ({ ...CHOICE, text: `Choix ${i}` })));
    const captain = hub.openPhone(hub.openTv().code);

    captain.send({ type: 'join', name: 'Léa', look: {} });

    captain.send({ type: 'settings', change: { difficulty: 'endless' } });

    expect(captain.shows()).toMatchObject({ captain: { settings: { difficulty: 'mixed' } } });

    captain.send({ type: 'settings', change: { difficulty: 'hard' } });

    captain.send({ type: 'settings', change: { turnOff: ['text'] } });

    expect(captain.shows()).toMatchObject({
      captain: { settings: { difficulty: 'hard' }, lengths: [10] },
    });
  });
});
