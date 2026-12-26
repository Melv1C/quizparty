import { LINES } from '@/features/game/lib/lines';
import type { Gesture } from '@/features/game/lib/reactions';
import type { TvPlayer } from '@/features/game/lib/round-view';

const VERBS: Record<Gesture, string> = {
  dance: 'danse',
  laugh: 'rit',
  clap: 'applaudit',
  rage: 'rage',
  cry: 'pleure',
  wave: 'fait coucou',
};

/** What the characters are doing and saying on the stage, in words, for screen readers. */
export function Reacting({ players }: { players: TvPlayer[] }) {
  return (
    <ul aria-label="Réactions" className="sr-only">
      {players.map(
        ({ name, gesture, line }) =>
          (gesture !== null || line !== null) && (
            <li key={name}>
              {name}
              {gesture !== null && ` ${VERBS[gesture.gesture]}`}
              {line !== null && ` : « ${LINES[line.line.moment][line.line.index]} »`}
            </li>
          ),
      )}
    </ul>
  );
}
