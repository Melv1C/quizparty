import type { Game } from '@/features/game/lib/engine';
import type { ServerMessage } from '@/features/game/lib/messages';
import { handoverAt, updatePresence } from '@/features/game/lib/presence';
import { moveOn } from '@/features/game/lib/round';
import { playerView, tvView } from '@/features/game/lib/views';

export interface Connection {
  id: string;
  send: (message: ServerMessage) => void;
  close: () => void;
}

export type Screen = Connection & ({ role: 'tv' } | { role: 'phone'; secret: string | null });

/** A live game, and the screens connected to it. */
export interface Room {
  game: Game;
  screens: Map<string, Screen>;
  removal?: NodeJS.Timeout;
  nextStep?: NodeJS.Timeout;
}

/** Send a screen what it has to show. */
export const show = (room: Room, screen: Screen) => {
  if (screen.role === 'tv') {
    screen.send(tvView(room.game, Date.now()));
  } else if (screen.secret !== null) {
    screen.send(playerView(room.game, screen.secret, Date.now()));
  }
};

const connectedPlayers = (room: Room) =>
  new Set(
    [...room.screens.values()].flatMap(screen =>
      screen.role === 'phone' && screen.secret !== null ? [screen.secret] : [],
    ),
  );

/** Bring the game up to date, show it on every screen, and come back when it moves on by itself. */
export const moveOnAndShow = (room: Room) => {
  const presence = { now: Date.now(), connected: connectedPlayers(room) };

  room.game = moveOn(updatePresence(room.game, presence), presence);

  for (const screen of room.screens.values()) {
    show(room, screen);
  }

  clearTimeout(room.nextStep);

  const { round } = room.game;
  const stepEnd = round === null || round.pausedAt !== null ? null : round.endsAt;
  const times = [stepEnd, handoverAt(room.game)].filter(time => time !== null);

  if (times.length > 0) {
    room.nextStep = setTimeout(
      () => {
        moveOnAndShow(room);
      },
      Math.min(...times) - Date.now(),
    ).unref();
  }
};
