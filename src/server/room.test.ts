import { describe, expect, it, vi } from 'vite-plus/test';

import { answer, start, waitForSteps } from '@/features/game/engine/test/game';
import { lobbyWith } from '@/features/game/engine/test/lobby';
import type { ServerMessage } from '@/features/game/lib/messages';

import { moveOnAndShow, type Screen } from './room';

const revealed = () => {
  const asked = start(lobbyWith(['Léa', 'Tom']), [
    {
      type: 'choice',
      text: 'Quelle est la capitale de la Belgique ?',
      choices: ['Gand', 'Bruxelles'],
      rightAnswer: 1,
      theme: 'Géographie',
      explanation: 'Bruxelles a 19 communes.',
    },
  ]);

  const game = waitForSteps(answer(answer(asked, ['Léa', 1]), ['Tom', 0]), 3);

  return { game, opensAt: game.round?.reactionsAt ?? 0 };
};

describe('a room', () => {
  it('comes back for the reactions that open while it shows the game', () => {
    vi.useFakeTimers();

    const { game, opensAt } = revealed();
    const shown: ServerMessage[] = [];

    const phone: Screen = {
      id: 'phone',
      address: '192.0.2.1',
      role: 'phone',
      secret: 'Léa',
      isRemote: false,
      close: vi.fn<() => void>(),
      send: message => {
        shown.push(message);

        vi.setSystemTime(opensAt);
      },
    };

    vi.setSystemTime(opensAt - 1);

    moveOnAndShow({ game, address: phone.address, screens: new Map([['phone', phone]]) });

    expect(shown.at(-1)).toMatchObject({ canReact: false });

    vi.advanceTimersByTime(1);

    expect(shown.at(-1)).toMatchObject({ canReact: true });
  });
});
