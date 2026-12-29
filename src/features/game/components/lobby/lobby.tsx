import { Panel } from '@/components/panel';
import { LookPicker } from '@/features/character/components/look-picker';
import { keepPickedLook } from '@/features/character/lib/picked-look';
import { StartForm } from '@/features/game/components/start-form';
import type { ClientMessage } from '@/features/game/lib/messages';
import type { PlayerView } from '@/features/game/lib/screen-view';
import { typeset } from '@/features/game/lib/wording';

import { Invite } from './invite';

/** What a player does before the game: pick a look, invite the others, and start it when they are the captain. */
export function Lobby({
  player,
  onSend,
}: {
  player: PlayerView;
  onSend: (message: ClientMessage) => void;
}) {
  return (
    <div className="flex flex-1 flex-col gap-4 lying:col-span-2 lying:grid lying:grid-cols-2 lying:items-start roomy:flex-none">
      <header className="text-center lying:col-start-2 lying:self-end">
        <h1 className="text-4xl/none font-display wrap-break-word">
          {typeset(`Bienvenue, ${player.name} !`)}
        </h1>
        {!player.isCaptain && (
          <p className="mt-2 font-medium text-balance text-muted-foreground">
            C’est le capitaine qui lance la partie.
          </p>
        )}
      </header>
      <div className="flex flex-1 flex-col lying:col-start-1 lying:row-span-2 lying:row-start-1">
        <LookPicker
          look={player.look}
          takenColours={player.takenColours}
          onPick={change => {
            keepPickedLook(change);

            onSend({ type: 'look', change });
          }}
        />
      </div>
      <div className="contents lying:col-start-2 lying:flex lying:flex-col lying:gap-3">
        <Panel className="flex flex-wrap items-center justify-between gap-2 py-2.5 pr-3 pl-4">
          <p className="text-sm font-semibold">
            Code de la partie{' '}
            <strong className="block text-4xl/none font-display">{player.code}</strong>
          </p>
          <Invite
            code={player.code}
            action="Inviter"
            canShare
            size="default"
            variant={player.isCaptain && !player.canStart ? 'default' : 'outline'}
          />
        </Panel>
        {player.isCaptain && <StartForm isSticky player={player} onSend={onSend} />}
      </div>
    </div>
  );
}
