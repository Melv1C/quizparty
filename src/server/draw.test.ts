import { describe, expect, it, onTestFinished, vi } from 'vite-plus/test';

import { seedDraws } from './draw';
import { roundOn, startHub, timeLeftOn } from './hub-screens';
import { QUESTIONS } from './questions';

const playGame = (seed: string | null = null) => {
  vi.useFakeTimers();

  onTestFinished(() => {
    seedDraws();
  });

  seedDraws(seed);

  const { openTv, openPhone, wait } = startHub(QUESTIONS);
  const tv = openTv();
  const [captain, second] = [openPhone(tv.code), openPhone(tv.code)];

  captain.send({ type: 'join', name: 'Léa', look: {} });

  second.send({ type: 'join', name: 'Tom', look: {} });

  captain.send({ type: 'start', length: 10 });

  const shown = Array.from({ length: 10 }, () => {
    if (roundOn(tv.shows())?.type === 'bluff') {
      wait(timeLeftOn(tv.shows()));
    }

    const view = { ...tv.shows(), secret: null };

    wait(1000);

    captain.send({ type: 'skip' });

    return view;
  });

  return { shown, secret: tv.secret };
};

describe(seedDraws, () => {
  it('draws the same game again with the same seed, but never the same secret', () => {
    const [first, again, other] = [playGame('a'), playGame('a'), playGame('b')];

    expect(first.shown).toContainEqual(
      expect.objectContaining({ round: expect.objectContaining({ step: 'vote' }) }),
    );

    expect(again.shown).toStrictEqual(first.shown);
    expect(again.secret).not.toBe(first.secret);
    expect(other.shown).not.toStrictEqual(first.shown);
  });

  it('draws at random without a seed', () => {
    expect(playGame().shown).not.toStrictEqual(playGame().shown);
  });
});
