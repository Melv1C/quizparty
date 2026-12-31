import { describe, expect, it } from 'vite-plus/test';

import { answer, send, start, waitForSteps } from '@/features/game/engine/test/game';
import { join, lobbyWith } from '@/features/game/engine/test/lobby';
import type { Line } from '@/features/game/lib/lines';

import type { Game } from './game';
import type { PlayMessage } from './play';
import type { Question } from './question';
import { playerView, tvView } from './views';

const QUESTION: Question = {
  type: 'choice',
  text: 'Quelle est la capitale de la Belgique ?',
  choices: ['Gand', 'Liège', 'Bruxelles', 'Namur'],
  rightAnswer: 2,
  theme: 'Géographie',
  explanation: 'Bruxelles a 19 communes.',
};

const DANCE: PlayMessage = { type: 'gesture', gesture: 'dance' };

const timesOf = ({ round }: Game) => ({ began: round?.beganAt ?? 0, end: round?.endsAt ?? 0 });

const revealed = (count = 2) => {
  const questions = Array.from({ length: count }, () => QUESTION);
  const asked = start(lobbyWith(['Léa', 'Tom']), questions);
  const answered = answer(answer(asked, ['Léa', 2]), ['Tom', 0]);
  const game = waitForSteps(answered, 3);

  return { game, ...timesOf(game) };
};

const nextStep = (before: Game) => {
  const game = waitForSteps(before);

  return { game, ...timesOf(game) };
};

const say = (moment: Line['moment'], index = 0) =>
  ({ type: 'line', line: { moment, index } }) satisfies PlayMessage;

const reactionsOn = (game: Game, now: number) =>
  tvView(game, now).players.map(({ gesture, line }) => [
    gesture?.gesture ?? null,
    line?.line ?? null,
  ]);

describe('a gesture', () => {
  it('plays for 2.4 seconds from a second after the reveal began, and not before', () => {
    const { game, began } = revealed();
    const at = began + 1000;

    expect(send(game, { ...DANCE, now: at - 1 })).toBe(game);

    const dancing = send(game, { ...DANCE, now: at });

    expect(reactionsOn(dancing, at)).toStrictEqual([
      ['dance', null],
      [null, null],
    ]);

    expect(playerView(dancing, 'Léa', at + 400)).toMatchObject({
      gesture: { gesture: 'dance', timeLeft: 2000 },
    });

    expect(reactionsOn(dancing, at + 2400)).toStrictEqual([
      [null, null],
      [null, null],
    ]);
  });

  it('goes on from the reveal to the ranking, and stops at the next question', () => {
    const { game, end } = revealed();
    const dancing = send(game, { ...DANCE, now: end - 100 });
    const ranking = nextStep(dancing);

    expect(reactionsOn(ranking.game, end)[0]).toStrictEqual(['dance', null]);
    expect(send(ranking.game, { ...DANCE, now: end })).toBe(ranking.game);

    const again = send(ranking.game, { ...DANCE, now: end + 2300 });
    const next = nextStep(again);

    expect(reactionsOn(again, end + 2300)[0]).toStrictEqual(['dance', null]);
    expect(reactionsOn(next.game, next.began)[0]).toStrictEqual([null, null]);
    expect(send(next.game, { ...DANCE, now: next.began + 5000 })).toBe(next.game);
  });

  it('waits on the podium until the winner has landed, whatever played before', () => {
    const { game: last, end } = revealed(1);
    const { game } = nextStep(send(last, { ...DANCE, now: end - 100 }));

    expect(reactionsOn(game, end)[0]).toStrictEqual([null, null]);
    expect(playerView(game, 'Léa', end + 5499)).toMatchObject({ canReact: false });
    expect(send(game, { ...DANCE, now: end + 5499 })).toBe(game);

    const dancing = send(game, { ...DANCE, now: end + 5500 });

    expect(playerView(dancing, 'Léa', end + 5500)).toMatchObject({
      canReact: true,
      gesture: { gesture: 'dance' },
    });
  });

  it('is refused during a pause', () => {
    const { game, began } = revealed();
    const paused = send(game, { type: 'pause', now: began + 3000 });

    expect(send(paused, { ...DANCE, now: began + 3100 })).toBe(paused);

    const resumed = send(paused, { type: 'resume', now: began + 60_000 });

    expect(send(resumed, { ...DANCE, now: began + 60_000 })).not.toBe(resumed);
  });

  it('does not open during a pause, which its delay does not count', () => {
    const { game, began } = revealed();
    const paused = send(game, { type: 'pause', now: began + 400 });
    const resumed = send(paused, { type: 'resume', now: began + 60_000 });

    expect(playerView(paused, 'Léa', began + 5000)).toMatchObject({ canReact: false });
    expect(playerView(resumed, 'Léa', began + 60_599)).toMatchObject({ canReact: false });
    expect(playerView(resumed, 'Léa', began + 60_600)).toMatchObject({ canReact: true });
  });

  it('is refused to a player who joined too late for the question', () => {
    const { game, began } = revealed();
    const joined = join(game, 'Zoé');
    const now = began + 3000;

    expect(send(joined, { ...DANCE, secret: 'Zoé', now })).toBe(joined);
    expect(playerView(joined, 'Zoé', now)).toMatchObject({ isWaiting: true, canReact: false });
  });

  it('changes no points', () => {
    const { game, began } = revealed();
    const now = began + 3000;
    const dancing = send(game, { ...DANCE, now });
    const pointsOn = (shown: Game) => tvView(shown, now).players.map(({ points }) => points);

    expect(pointsOn(dancing)).toStrictEqual(pointsOn(game));
  });
});

describe('a line', () => {
  it('plays for 2.8 seconds, along with a gesture', () => {
    const { game, began } = revealed();
    const now = began + 3000;
    const both = send(send(game, { ...DANCE, now }), { ...say('right', 3), now });

    expect(reactionsOn(both, now + 2399)[0]).toStrictEqual([
      'dance',
      { moment: 'right', index: 3 },
    ]);

    expect(reactionsOn(both, now + 2400)[0]).toStrictEqual([null, { moment: 'right', index: 3 }]);
    expect(send(both, { ...say('right'), now: now + 2799 })).toBe(both);
    expect(reactionsOn(both, now + 2800)[0]).toStrictEqual([null, null]);
    expect(send(both, { ...say('right'), now: now + 2800 })).not.toBe(both);
  });

  it.each([
    { secret: 'Léa', moment: 'right', others: ['wrong', 'ranking', 'podium'] },
    { secret: 'Tom', moment: 'wrong', others: ['right', 'ranking', 'podium'] },
  ] as const)('fits the result of $secret at the reveal', ({ secret, moment, others }) => {
    const { game, began } = revealed();
    const now = began + 3000;

    expect(send(game, { ...say(moment), secret, now })).not.toBe(game);

    for (const other of others) {
      expect(send(game, { ...say(other), secret, now })).toBe(game);
    }
  });

  it('is the same for everyone at the ranking, then on the podium', () => {
    const ranking = nextStep(revealed().game);
    const podium = nextStep(revealed(1).game);

    for (const secret of ['Léa', 'Tom']) {
      const at = { secret, now: ranking.began };
      const later = { secret, now: podium.began + 6000 };

      expect(send(ranking.game, { ...say('ranking'), ...at })).not.toBe(ranking.game);
      expect(send(ranking.game, { ...say('right'), ...at })).toBe(ranking.game);
      expect(send(podium.game, { ...say('podium'), ...later })).not.toBe(podium.game);
      expect(send(podium.game, { ...say('ranking'), ...later })).toBe(podium.game);
    }
  });
});
