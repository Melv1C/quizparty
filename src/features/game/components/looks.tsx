import { COLOURS, FACES } from '@/features/character/lib/drawing';
import { HATS } from '@/features/character/lib/hats';
import type { TvPlayer } from '@/features/game/lib/round-view';

/** The characters on the stage, in words, for screen readers. */
export function Looks({ players }: { players: TvPlayer[] }) {
  return (
    <ul className="sr-only">
      {players.map(({ name, look, isConnected }) => (
        <li key={name}>
          {name}
          {!isConnected && ', déconnecté'} : {COLOURS[look.colour].name}, {HATS[look.hat].name},{' '}
          {FACES[look.face].name}
        </li>
      ))}
    </ul>
  );
}
