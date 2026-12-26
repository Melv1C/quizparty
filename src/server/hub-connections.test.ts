import { describe, expect, it, vi } from 'vite-plus/test';

import { answerOn, secretOn, startHub } from './hub-screens';

const HOUR = 60 * 60 * 1000;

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

  it('ends the question when the only player who has not answered leaves', () => {
    const { openTv, openPhone } = startHub();
    const tv = openTv();
    const [captain, second] = [openPhone(tv.code), openPhone(tv.code)];

    captain.send({ type: 'join', name: 'Léa', look: {} });

    second.send({ type: 'join', name: 'Tom', look: {} });

    captain.send({ type: 'start', length: 15 });

    captain.send({ type: 'answer', answer: answerOn(captain.shows()) });

    second.close();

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

    const answer = answerOn(second.shows());

    second.send({ type: 'answer', answer });

    const secret = secretOn(second.shows());

    second.close();

    expect(tv.shows()).toMatchObject({ players: [{ isConnected: true }, { isConnected: false }] });

    const back = openPhone(tv.code, secret);

    expect(back.shows()).toMatchObject({ name: 'Tom', answer, round: { step: 'question' } });
    expect(tv.shows()).toMatchObject({ players: [{ isConnected: true }, { isConnected: true }] });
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

    expect(second.shows()).toMatchObject({ isCaptain: true, round: { isPaused: true } });
  });
});
