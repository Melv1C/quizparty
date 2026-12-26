import { describe, expect, it, vi } from 'vite-plus/test';

import type { ServerMessage } from '@/features/game/lib/messages';

import { Hub } from './hub';
import { answerOn, secretOn, startHub } from './hub-screens';

const HOUR = 60 * 60 * 1000;

const timeLeftOn = (view: ServerMessage | undefined) =>
  view?.type === 'tv' ? (view.round?.timeLeft ?? 0) : 0;

describe(Hub, () => {
  it('keeps the players of two games apart', () => {
    const { openTv, openPhone } = startHub();
    const [tv, otherTv] = [openTv(), openTv()];

    openPhone(tv.code).send({ type: 'join', name: 'Léa', look: {} });

    openPhone(otherTv.code).send({ type: 'join', name: 'Tom', look: {} });

    expect(tv.shows()).toMatchObject({ code: tv.code, players: [{ name: 'Léa' }] });
    expect(otherTv.shows()).toMatchObject({ code: otherTv.code, players: [{ name: 'Tom' }] });
  });

  it('makes a phone that joins twice a single player', () => {
    const { openTv, openPhone } = startHub();
    const tv = openTv();
    const phone = openPhone(tv.code);

    phone.send({ type: 'join', name: 'Léa', look: {} });

    phone.send({ type: 'join', name: 'Léa bis', look: {} });

    expect(phone.shows()).toMatchObject({ type: 'player', name: 'Léa' });
    expect(tv.shows()).toMatchObject({ players: [{ name: 'Léa' }] });
  });

  it('goes on by itself to the next question once the captain has started it', () => {
    vi.useFakeTimers();

    const { openTv, openPhone, wait } = startHub();
    const tv = openTv();
    const [captain, second] = [openPhone(tv.code), openPhone(tv.code)];

    captain.send({ type: 'join', name: 'Léa', look: {} });

    second.send({ type: 'join', name: 'Tom', look: {} });

    captain.send({ type: 'start', length: 15 });

    second.send({ type: 'answer', answer: answerOn(second.shows()) });

    expect(tv.shows()).toMatchObject({
      players: [{ hasAnswered: false }, { hasAnswered: true }],
      round: { step: 'question' },
    });

    wait(timeLeftOn(tv.shows()));

    expect(captain.shows()).toMatchObject({ round: { step: 'run' } });

    wait(5000);

    expect(tv.shows()).toMatchObject({ round: { step: 'reveal' } });

    wait(25_000);

    expect(tv.shows()).toMatchObject({ round: { step: 'question' } });
  });

  it('stands still during a pause, then goes on', () => {
    vi.useFakeTimers();

    const { openTv, openPhone, wait } = startHub();
    const tv = openTv();
    const [captain, second] = [openPhone(tv.code), openPhone(tv.code)];

    captain.send({ type: 'join', name: 'Léa', look: {} });

    second.send({ type: 'join', name: 'Tom', look: {} });

    captain.send({ type: 'start', length: 15 });

    const left = timeLeftOn(tv.shows());

    captain.send({ type: 'pause' });

    wait(HOUR);

    expect(tv.shows()).toMatchObject({ round: { step: 'question', isPaused: true } });

    second.send({ type: 'resume' });

    expect(tv.shows()).toMatchObject({ round: { isPaused: true } });

    captain.send({ type: 'resume' });

    wait(left - 1);

    expect(tv.shows()).toMatchObject({ round: { step: 'question', isPaused: false } });

    wait(1);

    expect(tv.shows()).toMatchObject({ round: { step: 'run' } });
  });

  it('keeps a kicked phone out of the game, even when it comes back', () => {
    const { openTv, openPhone } = startHub();
    const tv = openTv();
    const [captain, stranger] = [openPhone(tv.code), openPhone(tv.code)];

    captain.send({ type: 'join', name: 'Léa', look: {} });

    stranger.send({ type: 'join', name: 'Max', look: {} });

    const secret = secretOn(stranger.shows());

    captain.send({ type: 'kick', name: 'Max' });

    const back = openPhone(tv.code, secret);

    for (const phone of [stranger, back]) {
      expect(phone.shows()).toStrictEqual({ type: 'kicked' });

      phone.send({ type: 'join', name: 'Max', look: {} });
    }

    expect(tv.shows()).toMatchObject({ players: [{ name: 'Léa' }] });
  });

  it('stops a game for its TV and its captain only, and starts another one without joining again', () => {
    const { openTv, openPhone } = startHub();
    const [tv, otherTv] = [openTv(), openTv()];
    const [captain, second] = [openPhone(tv.code), openPhone(tv.code)];
    const stranger = openPhone(tv.code);

    captain.send({ type: 'join', name: 'Léa', look: {} });

    second.send({ type: 'join', name: 'Tom', look: {} });

    captain.send({ type: 'world', world: 'volcano' });

    const lobbies = [tv, captain, second].map(({ shows }) => shows());

    for (const allowed of [tv, captain]) {
      captain.send({ type: 'start', length: 10 });

      for (const screen of [second, otherTv, stranger]) {
        screen.send({ type: 'stop' });
      }

      expect(second.shows()).toMatchObject({ round: { step: 'question' } });

      allowed.send({ type: 'stop' });

      expect([tv, captain, second].map(({ shows }) => shows())).toStrictEqual(lobbies);
    }
  });

  it('lets a player leave, then come back as a new one', () => {
    const { openTv, openPhone } = startHub();
    const tv = openTv();
    const [captain, second] = [openPhone(tv.code), openPhone(tv.code)];

    captain.send({ type: 'join', name: 'Léa', look: {} });

    second.send({ type: 'join', name: 'Tom', look: {} });

    const secret = secretOn(captain.shows());

    captain.send({ type: 'start', length: 10 });

    second.send({ type: 'answer', answer: answerOn(second.shows()) });

    captain.send({ type: 'leave' });

    expect(captain.shows()).toStrictEqual({ type: 'left' });
    expect(second.shows()).toMatchObject({ isCaptain: true, round: { step: 'run' } });
    expect(tv.shows()).toMatchObject({ players: [{ name: 'Tom' }] });

    const back = openPhone(tv.code, secret);

    expect(back.shows()).toStrictEqual({ type: 'name-needed', refusal: null, hasTv: true });

    back.send({ type: 'join', name: 'Léa', look: {} });

    expect(back.shows()).toMatchObject({
      name: 'Léa',
      points: 0,
      isCaptain: false,
      isWaiting: true,
    });
  });

  it('ignores a message it cannot read', () => {
    const { openTv, openPhone } = startHub();
    const phone = openPhone(openTv().code);

    phone.send('hello');

    phone.send({ type: 'join', name: 'x'.repeat(17), look: {} });

    expect(phone.shows()).toStrictEqual({ type: 'name-needed', refusal: null, hasTv: true });
  });
});
