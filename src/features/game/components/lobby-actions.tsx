import { LookPicker } from '@/features/character/components/look-picker';
import { keepPickedLook } from '@/features/character/lib/picked-look';
import type { ClientMessage } from '@/features/game/lib/messages';
import type { PlayerView } from '@/features/game/lib/screen-view';

import { StartForm } from './start-form';

/** What a player does before the game: pick a look, and start it when they are the captain. */
export function LobbyActions({
  player,
  onSend,
}: {
  player: PlayerView;
  onSend: (message: ClientMessage) => void;
}) {
  return (
    <div className="flex flex-col gap-8">
      <LookPicker
        look={player.look}
        takenColours={player.takenColours}
        onPick={change => {
          keepPickedLook(change);

          onSend({ type: 'look', change });
        }}
      />
      {player.isCaptain && <StartForm action="Lancer la partie" player={player} onSend={onSend} />}
    </div>
  );
}
