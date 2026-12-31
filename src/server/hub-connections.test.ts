import { describe, expect, it, vi } from 'vite-plus/test';

import { playerOn, secretOn, startHub, timeLeftOn } from './hub-screens';

const HOUR = 60 * 60 * 1000;

const startAnsweredByCaptain = () => {
  vi.useFakeTimers();

  const hub = startHub();
  const tv = hub.openTv();
  const [captain, second] = [hub.openPhone(tv.code), hub.openPhone(tv.code)];

  captain.send({ type: 'join', name: 'Léa', look: {} });

  second.send({ type: 'join', name: 'Tom', look: {} });

  captain.send({ type: 'start', length: 15 });

  captain.send({ type: 'answer', answer: 0 });

  return { ...hub, tv, captain, second };
};

describe('the connections of a Hub', () => {
  it('removes a game that nobody was connected to for an hour', () => {
    vi.useFakeTimers();

    const { openTv, openPhone, wait } = startHub();
    const tv = openTv();

    tv.close();

    wait(HOUR - 1);

    const phone = openPhone(tv.code);

    wait(HOUR);

    phone.close();

    wait(HOUR - 1);

    openPhone(tv.code).close();

    wait(HOUR);

    expect(phone.shows()).toStrictEqual({ type: 'name-needed', refusal: null, hasTv: true });
    expect(openPhone(tv.code).shows()).toStrictEqual({ type: 'unknown-game' });
  });

  it('waits 5 seconds for the only player who has not answered, and no more at the next question', () => {
    const { tv, captain, second, wait } = startAnsweredByCaptain();

    second.close();

    wait(4999);

    expect(tv.shows()).toMatchObject({ round: { step: 'question' } });

    wait(1);

    expect(tv.shows()).toMatchObject({ round: { step: 'run' } });

    wait(60_000);

    captain.send({ type: 'skip' });

    expect(tv.shows()).toMatchObject({ round: { step: 'question', position: 2 } });

    captain.send({ type: 'answer', answer: 0 });

    expect(tv.shows()).toMatchObject({ round: { step: 'run' } });
  });

  it('waits for a player who came back in time like for anyone else', () => {
    const { tv, second, openPhone, wait } = startAnsweredByCaptain();
    const secret = secretOn(second.shows());

    second.close();

    wait(4999);

    const back = openPhone(tv.code, secret);

    wait(5000);

    expect(tv.shows()).toMatchObject({ round: { step: 'question' } });

    back.send({ type: 'answer', answer: 0 });

    expect(tv.shows()).toMatchObject({ round: { step: 'run' } });
  });

  it('never waits for a player beyond the timer', () => {
    const { tv, second, wait } = startAnsweredByCaptain();

    wait(timeLeftOn(tv.shows()) - 2000);

    second.close();

    wait(1999);

    expect(tv.shows()).toMatchObject({ round: { step: 'question' } });

    wait(1);

    expect(tv.shows()).toMatchObject({ round: { step: 'run' } });
  });

  it('does not wait for a disconnected player whom the captain removes', () => {
    const { tv, captain, second } = startAnsweredByCaptain();

    second.close();

    captain.send({ type: 'kick', name: 'Tom' });

    expect(tv.shows()).toMatchObject({ round: { step: 'run' } });
  });

  it('brings a TV back to its game, even next to another TV', () => {
    const { openScreen, openTv, openPhone } = startHub();
    const tv = openTv();

    openPhone(tv.code).send({ type: 'join', name: 'Léa', look: {} });

    const other = openTv(tv.secret);

    expect(other.shows()).toMatchObject({ code: tv.code, players: [{ name: 'Léa' }] });

    other.close();

    openPhone(tv.code).send({ type: 'join', name: 'Tom', look: {} });

    expect(tv.shows()).toMatchObject({ players: [{ name: 'Léa' }, { name: 'Tom' }] });

    const stranger = openScreen();

    stranger.send({ type: 'host', secret: 'from before the restart' });

    expect(stranger.shows()).toStrictEqual({ type: 'unknown-game' });
  });

  it('brings a phone back with its answer, and shows its absence on the TV', () => {
    const { openTv, openPhone } = startHub();
    const tv = openTv();
    const [captain, second] = [openPhone(tv.code), openPhone(tv.code)];

    captain.send({ type: 'join', name: 'Léa', look: {} });

    second.send({ type: 'join', name: 'Tom', look: {} });

    captain.send({ type: 'start', length: 15 });

    const answer = 0;

    second.send({ type: 'answer', answer });

    const secret = secretOn(second.shows());

    second.close();

    expect(tv.shows()).toMatchObject({ players: [{ isConnected: true }, { isConnected: false }] });

    const back = openPhone(tv.code, secret);

    expect(back.shows()).toMatchObject({ name: 'Tom', answer, round: { step: 'question' } });
    expect(tv.shows()).toMatchObject({ players: [{ isConnected: true }, { isConnected: true }] });
  });

  it('brings a player back with their points', () => {
    const { tv, second, openPhone, wait } = startAnsweredByCaptain();

    second.send({ type: 'answer', answer: 0 });

    wait(60_000);

    const { points } = playerOn(tv.shows(), 'Tom');
    const secret = secretOn(second.shows());

    second.close();

    expect(playerOn(tv.shows(), 'Tom')).toMatchObject({ isConnected: false });

    openPhone(tv.code, secret);

    expect(points).toBeGreaterThan(0);
    expect(playerOn(tv.shows(), 'Tom')).toMatchObject({ isConnected: true, points });
  });

  it('disconnects a phone that has gone silent, and keeps one that pings', () => {
    vi.useFakeTimers();

    const { openTv, openPhone, wait } = startHub();
    const tv = openTv();
    const [captain, second] = [openPhone(tv.code), openPhone(tv.code)];

    captain.send({ type: 'join', name: 'Léa', look: {} });

    second.send({ type: 'join', name: 'Tom', look: {} });

    second.goSilent();

    wait(15_000);

    expect(captain.isClosed()).toBe(false);
    expect(second.isClosed()).toBe(true);
    expect(tv.shows()).toMatchObject({ players: [{ isConnected: true }, { isConnected: false }] });
  });

  it('disconnects a screen that never says anything', () => {
    vi.useFakeTimers();

    const { openScreen, wait } = startHub();
    const mute = openScreen();

    mute.goSilent();

    wait(8000);

    expect(mute.isClosed()).toBe(false);

    wait(2000);

    expect(mute.isClosed()).toBe(true);
  });

  it('hands the captain role over by itself, even during a pause', () => {
    vi.useFakeTimers();

    const { openTv, openPhone, wait } = startHub();
    const tv = openTv();
    const [captain, second] = [openPhone(tv.code), openPhone(tv.code)];

    captain.send({ type: 'join', name: 'Léa', look: {} });

    second.send({ type: 'join', name: 'Tom', look: {} });

    captain.send({ type: 'start', length: 15 });

    captain.send({ type: 'pause' });

    captain.close();

    wait(30_000);

    expect(second.shows()).toMatchObject({ captain: {}, round: { isPaused: true } });
  });
});
