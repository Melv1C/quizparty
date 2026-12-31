import type { Game } from '@/features/game/engine/game';
import { advance, nextChangeAt } from '@/features/game/engine/time';
import { playerView, remoteView, tvView } from '@/features/game/engine/views';
import type { ServerMessage } from '@/features/game/lib/messages';

import { shuffle } from './draw';

export interface Connection {
  id: string;
  /** Whose fair share it counts for */
  address: string;
  send: (message: ServerMessage) => void;
  close: () => void;
}

export type Screen = Connection &
  ({ role: 'tv' } | { role: 'phone'; secret: string | null; isRemote: boolean });

export interface Room {
  game: Game;
  /** The address that created it */
  address: string;
  screens: Map<string, Screen>;
  removal?: NodeJS.Timeout;
  nextStep?: NodeJS.Timeout;
}

/** Whether this secret is one of the game's, the kicked players' included. */
export const knows = ({ players, kicked }: Game, secret: string | null) =>
  players.some(player => player.secret === secret) || kicked.some(other => other === secret);

export const show = (room: Room, screen: Screen) => {
  if (screen.role === 'tv') {
    screen.send(tvView(room.game, Date.now()));
  } else if (screen.secret !== null) {
    const viewFor = screen.isRemote ? remoteView : playerView;

    screen.send(viewFor(room.game, screen.secret, Date.now()));
  }
};

const connectedPlayers = (room: Room) =>
  new Set(
    [...room.screens.values()].flatMap(screen =>
      screen.role === 'phone' && screen.secret !== null ? [screen.secret] : [],
    ),
  );

/** Bring the game up to date, show it on every screen, and come back when it changes by itself. */
export const moveOnAndShow = (room: Room) => {
  const presence = { now: Date.now(), connected: connectedPlayers(room) };

  room.game = advance(room.game, presence, items => shuffle(items, 'proposals'));

  for (const screen of room.screens.values()) {
    show(room, screen);
  }

  clearTimeout(room.nextStep);

  const nextAt = nextChangeAt(room.game, presence.now);

  if (nextAt !== null) {
    room.nextStep = setTimeout(() => {
      moveOnAndShow(room);
    }, nextAt - Date.now()).unref();
  }
};
