import { describe, expect, it, vi } from 'vite-plus/test';

import type { Question } from '@/features/game/engine/question';
import type { ServerMessage } from '@/features/game/lib/messages';
import { THEMES, type Option } from '@/features/game/lib/options/themes-and-types';

import { startHub } from './hub-screens';
import { QUESTIONS } from './questions';

const questionsOn = (theme: string, count: number) =>
  Array.from(
    { length: count },
    (_, i) =>
      ({
        type: 'choice',
        text: `${theme} ${i + 1}`,
        choices: ['Vrai', 'Faux'],
        rightAnswer: 0,
        theme,
        explanation: 'Une explication.',
      }) satisfies Question,
  );

const questionOn = (view: ServerMessage | undefined) =>
  QUESTIONS.filter(({ text }) => view?.type === 'tv' && view.round?.text === text);

const openLobby = (questions: Question[] = QUESTIONS) => {
  vi.useFakeTimers();

  const hub = startHub(questions);
  const tv = hub.openTv();
  const [captain, second] = [hub.openPhone(tv.code), hub.openPhone(tv.code)];

  captain.send({ type: 'join', name: 'Léa', look: {} });

  second.send({ type: 'join', name: 'Tom', look: {} });

  const turn = (isOn: boolean, options: readonly Option[], screen = captain) => {
    screen.send({ type: 'settings', change: isOn ? { turnOn: options } : { turnOff: options } });
  };

  const start = (length: number) => {
    captain.send({ type: 'start', length });
  };

  return { ...hub, tv, captain, second, turn, start };
};

describe('the themes and the types of a game', () => {
  it('are the only ones that it asks', () => {
    const { tv, captain, turn, start, wait } = openLobby();
    const asked: Question[] = [];

    turn(false, THEMES);

    turn(true, ['Sport', 'Musique']);

    turn(false, ['number', 'text', 'bluff']);

    start(10);

    for (let position = 1; position <= 10; position += 1) {
      asked.push(...questionOn(tv.shows()));

      wait(1000);

      captain.send({ type: 'skip' });
    }

    expect(tv.shows()).toMatchObject({ round: { step: 'podium', total: 10 } });
    expect(asked).toHaveLength(10);
    expect(new Set(asked.map(({ type }) => type))).toStrictEqual(new Set(['choice']));
    expect(new Set(asked.map(({ theme }) => theme))).toStrictEqual(new Set(['Sport', 'Musique']));
  });

  it('are all on until the captain turns some off, which only they see', () => {
    const { tv, captain, second, turn } = openLobby();

    turn(false, ['Sport'], second);

    turn(false, ['Culture générale' as Option]);

    expect(captain.shows()).toMatchObject({
      captain: { settings: { off: [] }, lengths: [10, 15, 25] },
    });

    turn(false, ['Sport']);

    turn(false, ['text']);

    expect(captain.shows()).toMatchObject({
      captain: { settings: { off: ['Sport', 'text'] } },
    });

    expect(second.shows()).toMatchObject({ captain: null });
    expect(tv.shows()).not.toHaveProperty('captain');
  });

  it('cannot change during a game', () => {
    const { captain, turn, start } = openLobby();

    start(10);

    turn(false, ['Sport']);

    expect(captain.shows()).toMatchObject({
      round: { step: 'question' },
      captain: { settings: { off: [] } },
    });
  });

  it('keep one type on', () => {
    const { captain, turn } = openLobby();

    turn(false, ['choice']);

    turn(false, ['number']);

    turn(false, ['bluff']);

    turn(false, ['text']);

    expect(captain.shows()).toMatchObject({
      captain: { settings: { off: ['choice', 'number', 'bluff'] } },
    });
  });

  it('only leave the lengths that they can fill', () => {
    const { captain, turn, start } = openLobby([
      ...questionsOn('Sport', 14),
      ...questionsOn('Musique', 11),
    ]);

    turn(false, ['Musique']);

    expect(captain.shows()).toMatchObject({ captain: { lengths: [10] } });

    start(15);

    expect(captain.shows()).toMatchObject({ round: null });

    turn(true, ['Musique']);

    expect(captain.shows()).toMatchObject({ captain: { lengths: [10, 15, 25] } });

    turn(false, ['Musique']);

    start(10);

    expect(captain.shows()).toMatchObject({ round: { total: 10 } });
  });

  it('start no game with fewer than 10 questions', () => {
    const { captain, turn, start } = openLobby([
      ...questionsOn('Sport', 9),
      ...questionsOn('Musique', 1),
    ]);

    turn(false, ['Musique']);

    start(10);

    expect(captain.shows()).toMatchObject({ round: null, captain: { lengths: [] } });
  });
});
