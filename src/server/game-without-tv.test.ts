import { describe, expect, it, vi } from 'vite-plus/test';

import { startHub } from './hub-screens';

const HOUR = 60 * 60 * 1000;

describe('a game without a TV', () => {
  it('has its creator as the captain, and tells every player its code', () => {
    const { createGame, openPhone } = startHub();
    const creator = createGame();
    const { code } = creator;

    const captain = openPhone(code);

    creator.close();

    expect(captain.shows()).toStrictEqual({ type: 'name-needed', refusal: null, hasTv: false });

    captain.send({ type: 'join', name: 'Léa', look: {}, isRemote: true });

    const second = openPhone(code);

    second.send({ type: 'join', name: 'Tom', look: {}, isRemote: false });

    expect(captain.shows()).toMatchObject({ isCaptain: true, code, hasTv: false, stage: {} });
    expect(second.shows()).toMatchObject({ isCaptain: false, code, hasTv: false });
  });

  it('is removed after an hour without anyone, even when its creator never joined', () => {
    vi.useFakeTimers();

    const { createGame, openPhone, wait } = startHub();
    const creator = createGame();

    creator.close();

    wait(HOUR - 1);

    const player = openPhone(creator.code);

    player.send({ type: 'join', name: 'Léa', look: {} });

    wait(HOUR);

    expect(player.shows()).toMatchObject({ type: 'player' });

    player.close();

    wait(HOUR);

    expect(openPhone(creator.code).shows()).toStrictEqual({ type: 'unknown-game' });
  });
});
