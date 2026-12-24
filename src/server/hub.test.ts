import { describe, expect, it, vi } from 'vite-plus/test';

import type { ServerMessage } from '@/features/game/lib/messages';

import { Hub } from './hub';

const HOUR = 60 * 60 * 1000;

const startHub = () => {
  const hub = new Hub();
  let screens = 0;

  const openScreen = () => {
    const shown: ServerMessage[] = [];

    screens += 1;

    const connection = {
      id: String(screens),
      send: (message: ServerMessage) => {
        shown.push(message);
      },
    };

    return {
      send: (message: unknown) => {
        hub.receive(connection, JSON.stringify(message));
      },
      close: () => {
        hub.leave(connection.id);
      },
      shows: () => shown.at(-1),
    };
  };

  const openTv = () => {
    const tv = openScreen();

    tv.send({ type: 'host' });

    const view = tv.shows();

    if (view?.type !== 'tv') {
      throw new TypeError('The TV got no game');
    }

    return { ...tv, code: view.code };
  };

  const openPhone = (code: string, secret: string | null = null) => {
    const phone = openScreen();

    phone.send({ type: 'enter', code, secret });

    return phone;
  };

  return { openTv, openPhone };
};

const answerOn = (view: ServerMessage | undefined) =>
  view?.type === 'player' && view.round?.type === 'text' ? 'Bonjour' : 0;

const secretOn = (view: ServerMessage | undefined) =>
  view?.type === 'player' ? view.secret : null;

const timeLeftOn = (view: ServerMessage | undefined) =>
  view?.type === 'tv' ? (view.round?.timeLeft ?? 0) : 0;

describe(Hub, () => {
  it('keeps the players of two games apart', () => {
    const { openTv, openPhone } = startHub();
    const [tv, otherTv] = [openTv(), openTv()];

    openPhone(tv.code).send({ type: 'join', name: 'Léa' });

    openPhone(otherTv.code).send({ type: 'join', name: 'Tom' });

    expect(tv.shows()).toMatchObject({ code: tv.code, players: [{ name: 'Léa' }] });
    expect(otherTv.shows()).toMatchObject({ code: otherTv.code, players: [{ name: 'Tom' }] });
  });

  it('makes a phone that joins twice a single player', () => {
    const { openTv, openPhone } = startHub();
    const tv = openTv();
    const phone = openPhone(tv.code);

    phone.send({ type: 'join', name: 'Léa' });

    phone.send({ type: 'join', name: 'Léa bis' });

    expect(phone.shows()).toMatchObject({ type: 'player', name: 'Léa' });
    expect(tv.shows()).toMatchObject({ players: [{ name: 'Léa' }] });
  });

  it('removes a game that nobody was connected to for an hour', () => {
    vi.useFakeTimers();

    const { openTv, openPhone } = startHub();
    const tv = openTv();

    tv.close();

    vi.advanceTimersByTime(HOUR - 1);

    const phone = openPhone(tv.code);

    vi.advanceTimersByTime(HOUR);

    phone.close();

    vi.advanceTimersByTime(HOUR - 1);

    openPhone(tv.code).close();

    vi.advanceTimersByTime(HOUR);

    expect(phone.shows()).toStrictEqual({ type: 'name-needed', refusal: null });
    expect(openPhone(tv.code).shows()).toStrictEqual({ type: 'unknown-game' });
  });

  it('goes on by itself to the next question once the captain has started it', () => {
    vi.useFakeTimers();

    const { openTv, openPhone } = startHub();
    const tv = openTv();
    const [captain, second] = [openPhone(tv.code), openPhone(tv.code)];

    captain.send({ type: 'join', name: 'Léa' });

    second.send({ type: 'join', name: 'Tom' });

    captain.send({ type: 'start', length: 15 });

    second.send({ type: 'answer', answer: answerOn(second.shows()) });

    expect(tv.shows()).toMatchObject({
      players: [{ hasAnswered: false }, { hasAnswered: true }],
      round: { step: 'question' },
    });

    vi.advanceTimersByTime(timeLeftOn(tv.shows()));

    expect(captain.shows()).toMatchObject({ round: { step: 'run' } });

    vi.advanceTimersByTime(5000);

    expect(tv.shows()).toMatchObject({ round: { step: 'reveal' } });

    vi.advanceTimersByTime(25_000);

    expect(tv.shows()).toMatchObject({ round: { step: 'question' } });
  });

  it('stands still during a pause, then goes on', () => {
    vi.useFakeTimers();

    const { openTv, openPhone } = startHub();
    const tv = openTv();
    const [captain, second] = [openPhone(tv.code), openPhone(tv.code)];

    captain.send({ type: 'join', name: 'Léa' });

    second.send({ type: 'join', name: 'Tom' });

    captain.send({ type: 'start', length: 15 });

    const left = timeLeftOn(tv.shows());

    captain.send({ type: 'pause' });

    vi.advanceTimersByTime(HOUR);

    expect(tv.shows()).toMatchObject({ round: { step: 'question', isPaused: true } });

    second.send({ type: 'resume' });

    expect(tv.shows()).toMatchObject({ round: { isPaused: true } });

    captain.send({ type: 'resume' });

    vi.advanceTimersByTime(left - 1);

    expect(tv.shows()).toMatchObject({ round: { step: 'question', isPaused: false } });

    vi.advanceTimersByTime(1);

    expect(tv.shows()).toMatchObject({ round: { step: 'run' } });
  });

  it('keeps a kicked phone out of the game, even when it comes back', () => {
    const { openTv, openPhone } = startHub();
    const tv = openTv();
    const [captain, stranger] = [openPhone(tv.code), openPhone(tv.code)];

    captain.send({ type: 'join', name: 'Léa' });

    stranger.send({ type: 'join', name: 'Max' });

    const secret = secretOn(stranger.shows());

    captain.send({ type: 'kick', name: 'Max' });

    const back = openPhone(tv.code, secret);

    for (const phone of [stranger, back]) {
      expect(phone.shows()).toStrictEqual({ type: 'kicked' });

      phone.send({ type: 'join', name: 'Max' });
    }

    expect(tv.shows()).toMatchObject({ players: [{ name: 'Léa' }] });
  });

  it('ends the question when the only player who has not answered leaves', () => {
    const { openTv, openPhone } = startHub();
    const tv = openTv();
    const [captain, second] = [openPhone(tv.code), openPhone(tv.code)];

    captain.send({ type: 'join', name: 'Léa' });

    second.send({ type: 'join', name: 'Tom' });

    captain.send({ type: 'start', length: 15 });

    captain.send({ type: 'answer', answer: answerOn(captain.shows()) });

    second.close();

    expect(tv.shows()).toMatchObject({ round: { step: 'run' } });
  });

  it('ignores a message it cannot read', () => {
    const { openTv, openPhone } = startHub();
    const phone = openPhone(openTv().code);

    phone.send('hello');

    phone.send({ type: 'join', name: 'x'.repeat(17) });

    expect(phone.shows()).toStrictEqual({ type: 'name-needed', refusal: null });
  });
});
