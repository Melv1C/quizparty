import { describe, expect, it, vi } from 'vite-plus/test';

import { secretOn, startHub } from './hub-screens';

const HOUR = 60 * 60 * 1000;

const ELSEWHERE = '198.51.100.7';

const HOST = { type: 'host', secret: null };

describe('the fair share of an address', () => {
  it('is 10 games at once, empty ones included, until a code is free again', () => {
    vi.useFakeTimers();

    const { openScreen, openTv, createGame, wait } = startHub();
    const [visitor, neighbour] = [openScreen(), openScreen(ELSEWHERE)];

    for (let game = 0; game < 5; game += 1) {
      openTv();

      createGame().close();
    }

    for (const start of [HOST, { type: 'create' }]) {
      visitor.send(start);

      expect(visitor.shows()).toStrictEqual({ type: 'turned-away', reason: 'too-many-games' });
    }

    neighbour.send(HOST);

    expect(neighbour.shows()).toMatchObject({ type: 'tv' });

    wait(HOUR);

    visitor.send(HOST);

    expect(visitor.shows()).toMatchObject({ type: 'tv' });
  });

  it('does not count a TV or a phone that comes back as a new game', () => {
    const { openScreen, openTv, openPhone } = startHub();
    const tvs = Array.from({ length: 9 }, () => openTv());

    for (const tv of tvs) {
      const phone = openPhone(tv.code);

      phone.send({ type: 'join', name: 'Léa', look: {} });

      const secret = secretOn(phone.shows());

      tv.close();

      phone.close();

      expect(openTv(tv.secret).code).toBe(tv.code);
      expect(openPhone(tv.code, secret).shows()).toMatchObject({ name: 'Léa' });
    }

    expect(openTv().shows()).toMatchObject({ type: 'tv' });

    const eleventh = openScreen();

    eleventh.send(HOST);

    expect(eleventh.shows()).toMatchObject({ reason: 'too-many-games' });
  });

  it('leaves room for a full game whose screens all come back before the server notices', () => {
    const { openTv, openPhone } = startHub();
    const tv = openTv();

    const phones = Array.from({ length: 12 }, (_, index) => {
      const phone = openPhone(tv.code);

      phone.send({ type: 'join', name: `Joueur ${index}`, look: {} });

      return phone;
    });

    phones[0]?.send({ type: 'start', length: 10 });

    const back = [
      openTv(tv.secret),
      ...phones.map(({ shows }) => openPhone(tv.code, secretOn(shows()))),
    ];

    for (const screen of back) {
      expect(screen.shows()).toMatchObject({ round: { step: 'question', position: 1 } });
    }
  });

  it('gives no game when no code is left, and says so', () => {
    const { openScreen, openTv } = startHub(undefined, ['0000', '0001']);
    const visitor = openScreen(ELSEWHERE);

    openTv();

    openTv();

    for (const start of [HOST, { type: 'create' }]) {
      visitor.send(start);

      expect(visitor.shows()).toStrictEqual({ type: 'turned-away', reason: 'no-code-left' });
    }
  });

  it('is 50 connections at once: a further one is refused until another closes', () => {
    const { openScreen } = startHub();
    const [first] = Array.from({ length: 50 }, () => openScreen());
    const [refused, neighbour] = [openScreen(), openScreen(ELSEWHERE)];

    for (const screen of [refused, neighbour]) {
      screen.send(HOST);
    }

    expect(refused.isClosed()).toBe(true);
    expect(refused.shows()).toStrictEqual({ type: 'turned-away', reason: 'too-many-connections' });
    expect(neighbour.shows()).toMatchObject({ type: 'tv' });

    refused.close();

    expect(openScreen().isClosed()).toBe(true);

    first?.close();

    expect(openScreen().isClosed()).toBe(false);
  });
});

describe('the fair share of a connection', () => {
  it('is 100 messages in 10 seconds, pings included: one more closes it, and the others play on', () => {
    vi.useFakeTimers();

    const { openTv, openPhone } = startHub();
    const tv = openTv();
    const [captain, flooder] = [openPhone(tv.code), openPhone(tv.code)];

    captain.send({ type: 'join', name: 'Léa', look: {} });

    flooder.send({ type: 'join', name: 'Tom', look: {} });

    for (let pair = 0; pair < 49; pair += 1) {
      flooder.send({ type: 'ping' });

      flooder.send('nonsense');
    }

    expect(flooder.isClosed()).toBe(false);

    flooder.send({ type: 'ping' });

    captain.send({ type: 'start', length: 10 });

    expect(flooder.isClosed()).toBe(true);
    expect(captain.isClosed()).toBe(false);

    expect(tv.shows()).toMatchObject({
      players: [{ isConnected: true }, { isConnected: false }],
      round: { step: 'question' },
    });
  });

  it('leaves room for a player who taps 8 times a second for a minute', () => {
    vi.useFakeTimers();

    const { openTv, openPhone, wait } = startHub();
    const player = openPhone(openTv().code);

    player.send({ type: 'join', name: 'Léa', look: {} });

    for (let second = 0; second < 60; second += 1) {
      for (const hat of ['crown', 'chef', 'viking', 'cowboy']) {
        player.send({ type: 'look', change: { hat } });

        player.send({ type: 'gesture', gesture: 'dance' });
      }

      wait(1000);
    }

    expect(player.isClosed()).toBe(false);
    expect(player.shows()).toMatchObject({ look: { hat: 'cowboy' } });
  });
});
