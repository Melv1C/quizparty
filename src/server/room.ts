import { stepEndOf } from '@/features/game/engine/clock';
import type { Game } from '@/features/game/engine/game';
import { handoverAt, updatePresence } from '@/features/game/engine/presence';
import { moveOn } from '@/features/game/engine/round';
import { playerView, tvView } from '@/features/game/engine/views';
import type { ServerMessage } from '@/features/game/lib/messages';

export interface Connection {
  id: string;
  send: (message: ServerMessage) => void;
  close: () => void;
}

export type Screen = Connection & ({ role: 'tv' } | { role: 'phone'; secret: string | null });

export interface Room {
  game: Game;
  screens: Map<string, Screen>;
  removal?: NodeJS.Timeout;
  nextStep?: NodeJS.Timeout;
}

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

  const times = [stepEndOf(room.game), handoverAt(room.game)].filter(time => time !== null);

  if (times.length > 0) {
    room.nextStep = setTimeout(
      () => {
        moveOnAndShow(room);
      },
      Math.min(...times) - Date.now(),
    ).unref();
  }
};
