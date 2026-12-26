import { LookPicker } from '@/features/character/components/look-picker';
import { keepPickedLook } from '@/features/character/lib/picked-look';
import { StartForm } from '@/features/game/components/start-form';
import type { ClientMessage } from '@/features/game/lib/messages';
import type { PlayerView } from '@/features/game/lib/screen-view';

import { Invite } from './invite';

/** What a player does before the game: invite the others, pick a look, and start it when they are the captain. */
export function LobbyActions({
  player,
  onSend,
}: {
  player: PlayerView;
  onSend: (message: ClientMessage) => void;
}) {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-3">
        <p className="font-semibold">
          Code de la partie <strong className="block text-5xl font-display">{player.code}</strong>
        </p>
        <Invite code={player.code} action="Inviter" canShare size="lg" />
      </div>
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
