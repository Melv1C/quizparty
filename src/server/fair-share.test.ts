import { describe, expect, it, vi } from 'vite-plus/test';

import { secretOn, startHub } from './hub-screens';

const HOUR = 60 * 60 * 1000;

const DAY = 24 * HOUR;

const HOME = '192.0.2.1';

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

describe('the questions that an address uses up', () => {
  it('are those of 10 games a day, then its games leave the new ones to the others', () => {
    vi.useFakeTimers();

    const { openScreen, createGame, openPhone, wait, deck } = startHub();
    const draw = vi.spyOn(deck, 'draw');

    const startAndStop = (address: string, times: number) => {
      const { code } = createGame();
      const [captain, friend] = [openScreen(address), openPhone(code)];

      captain.send({ type: 'enter', code, secret: null });

      captain.send({ type: 'join', name: 'Léa', look: {} });

      friend.send({ type: 'join', name: 'Tom', look: {} });

      for (let game = 0; game < times; game += 1) {
        captain.send({ type: 'start', length: 10 });

        captain.send({ type: 'stop' });
      }

      return draw.mock.calls.splice(0).map(call => call.at(-1));
    };

    const ten = Array.from({ length: 10 }, () => true);

    expect(startAndStop(HOME, 12)).toStrictEqual([...ten, false, false]);
    expect(startAndStop(ELSEWHERE, 1)).toStrictEqual([true]);

    wait(DAY);

    expect(startAndStop(HOME, 1)).toStrictEqual([true]);
  });
});

describe('the traffic of an address', () => {
  it('is 100 new connections a minute, however short, and a refused one does not make the wait longer', () => {
    vi.useFakeTimers();

    const { openScreen, wait } = startHub();
    const open = (count: number) => Array.from({ length: count }, () => openScreen());

    const closeAll = (screens: ReturnType<typeof open>) => {
      for (const { close } of screens) {
        close();
      }
    };

    for (let batch = 0; batch < 4; batch += 1) {
      const screens = open(25);

      expect(screens.some(({ isClosed }) => isClosed())).toBe(false);

      closeAll(screens);
    }

    wait(59_000);

    const refused = open(25);

    expect(refused.every(({ isClosed }) => isClosed())).toBe(true);

    expect(refused[0]?.shows()).toStrictEqual({ type: 'turned-away', reason: 'too-many-attempts' });

    expect(openScreen(ELSEWHERE).isClosed()).toBe(false);

    wait(1000);

    expect(openScreen().isClosed()).toBe(false);
  });

  it('is 1,000 messages in 10 seconds, even from new connections, and the others play on', () => {
    vi.useFakeTimers();

    const { openScreen, wait } = startHub();
    const neighbour = openScreen(ELSEWHERE);

    const flood = (count: number) => {
      const screen = openScreen();

      for (let message = 0; message < count; message += 1) {
        screen.send({ type: 'ping' });
      }

      screen.close();

      return screen.isClosed();
    };

    expect(Array.from({ length: 10 }, () => flood(100))).not.toContain(true);
    expect(flood(1)).toBe(true);

    neighbour.send(HOST);

    expect(neighbour.shows()).toMatchObject({ type: 'tv' });

    wait(10_000);

    expect(flood(1)).toBe(false);
  });

  it('leaves room for 12 phones and a TV that come back at once after a restart of the server', () => {
    const { openScreen } = startHub();
    const secret = 'from before the restart';

    const hellos = [
      { type: 'host', secret },
      ...Array.from({ length: 12 }, () => ({ type: 'enter', code: 'gone', secret })),
    ];

    for (const hello of hellos) {
      const screen = openScreen();

      screen.send(hello);

      expect(screen.shows()).toStrictEqual({ type: 'unknown-game' });
    }
  });
});

describe('the tries of an address', () => {
  const TEN_MINUTES = 10 * 60 * 1000;

  it('are 60 joins in 10 minutes, even from new connections, and never stop a player who comes back', () => {
    vi.useFakeTimers();

    const { openTv, openPhone, wait } = startHub();
    const tvs = Array.from({ length: 6 }, () => openTv());

    const join = (code: string, name: string) => {
      const phone = openPhone(code);

      phone.send({ type: 'join', name, look: {} });

      phone.close();

      return phone.shows();
    };

    const names = Array.from({ length: 10 }, (_, index) => `Joueur ${index}`);
    const joined = tvs.flatMap(tv => names.map(name => join(tv.code, name)));
    const [{ code }] = tvs;

    expect(new Set(joined.map(view => view?.type))).toStrictEqual(new Set(['player']));

    expect(join(code, 'Léa')).toMatchObject({ type: 'name-needed', refusal: 'too-many-joins' });

    expect(openPhone(code, secretOn(joined[0])).shows()).toMatchObject({ name: 'Joueur 0' });

    wait(TEN_MINUTES);

    expect(join(code, 'Léa')).toMatchObject({ type: 'player', name: 'Léa' });
  });

  it('are 30 unknown codes in 10 minutes, then the same answer for every code but their own game', () => {
    vi.useFakeTimers();

    const { openTv, openPhone, openScreen, wait } = startHub(undefined, ['0001']);
    const { code } = openTv();
    const unknown = '0000';
    const player = openPhone(code);

    player.send({ type: 'join', name: 'Léa', look: {} });

    for (let attempt = 0; attempt < 30; attempt += 1) {
      const phone = openPhone(unknown);

      expect(phone.shows()).toStrictEqual({ type: 'unknown-game' });

      phone.close();
    }

    const refusal = { type: 'turned-away', reason: 'too-many-codes' };

    expect([code, unknown].map(tried => openPhone(tried).shows())).toStrictEqual([
      refusal,
      refusal,
    ]);

    const back = openPhone(code, secretOn(player.shows()));

    expect(back.shows()).toMatchObject({ name: 'Léa' });

    const neighbour = openScreen(ELSEWHERE);

    neighbour.send({ type: 'enter', code, secret: null });

    expect(neighbour.shows()).toMatchObject({ type: 'name-needed' });

    wait(TEN_MINUTES);

    expect(openPhone(code).shows()).toMatchObject({ type: 'name-needed' });
  });

  it('leave a seat for a real player when others joined and went away', () => {
    vi.useFakeTimers();

    const { openTv, openPhone, wait } = startHub();
    const tv = openTv();

    for (let index = 0; index < 12; index += 1) {
      const phone = openPhone(tv.code);

      phone.send({ type: 'join', name: `Joueur ${index}`, look: {} });

      phone.close();
    }

    const friend = openPhone(tv.code);

    friend.send({ type: 'join', name: 'Léa', look: {} });

    expect(friend.shows()).toMatchObject({ type: 'name-needed', refusal: 'game-full' });

    wait(30_000);

    friend.send({ type: 'join', name: 'Léa', look: {} });

    expect(friend.shows()).toMatchObject({ type: 'player', name: 'Léa', captain: {} });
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
