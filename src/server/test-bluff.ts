import { vi } from 'vite-plus/test';

import type { Question } from '@/features/game/engine/question';
import type { ServerMessage } from '@/features/game/lib/messages';

import { startHub, timeLeftOn } from './hub-screens';

/** The right answer of every bluff, as the players read it. */
export const TRUTH = 'LAMA';

const BLUFFS = Array.from(
  { length: 10 },
  (_, i) =>
    ({
      type: 'choice',
      text: `Quel animal ${i + 1} ?`,
      choices: ['Le zèbre', 'Un lama', 'L’autruche', 'Le bœuf'],
      rightAnswer: 1,
      otherWordings: ['Alpaga'],
      theme: 'Animaux',
      funFact: 'Une anecdote.',
    }) satisfies Question,
);

export const roundOn = (view: ServerMessage | undefined) =>
  view?.type === 'tv' || view?.type === 'player' ? view.round : null;

export const proposalsOn = (view: ServerMessage | undefined) => {
  const round = roundOn(view);

  return round?.type === 'bluff' ? round.choices : [];
};

const NAMES = ['Léa', 'Tom', 'Zoé'];

/** Three players in a game of bluffs: the captain and Tom in front of the TV, Zoé at a distance. */
export const startBluff = (settings: object = {}) => {
  vi.useFakeTimers();

  const hub = startHub(BLUFFS);
  const tv = hub.openTv();
  const lea = hub.openPhone(tv.code);
  const tom = hub.openPhone(tv.code);
  const zoe = hub.openRemote(tv.code);
  const players = [lea, tom, zoe];

  for (const [index, player] of players.entries()) {
    player.send({ type: 'join', name: NAMES[index], look: {}, isRemote: player === zoe });
  }

  lea.send({ type: 'switch', options: ['bluff'], isOn: true });

  lea.send({ type: 'settings', change: settings });

  lea.send({ type: 'start', length: 10 });

  const answer = (player: typeof lea, value: number | string) => {
    player.send({ type: 'answer', answer: value });
  };

  const write = (...lies: string[]) => {
    for (const [index, lie] of lies.entries()) {
      answer(players[index], lie);
    }
  };

  const voteFor = (player: typeof lea, text: string) => {
    answer(player, proposalsOn(tv.shows()).indexOf(text));
  };

  const finishStep = () => {
    hub.wait(timeLeftOn(tv.shows()));
  };

  return { ...hub, tv, lea, tom, zoe, players, answer, write, voteFor, finishStep };
};
