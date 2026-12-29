import { Panel } from '@/components/panel';
import { LookPicker } from '@/features/character/components/look-picker';
import { keepPickedLook } from '@/features/character/lib/picked-look';
import { StartForm } from '@/features/game/components/captain/start-form';
import type { ClientMessage } from '@/features/game/lib/messages';
import type { PlayerView } from '@/features/game/lib/screen-view';
import { typeset } from '@/features/game/lib/wording';

import { Invite } from './invite';

export function Lobby({
  player,
  onSend,
}: {
  player: PlayerView;
  onSend: (message: ClientMessage) => void;
}) {
  const { captain } = player;

  return (
    <div className="flex flex-1 flex-col gap-4 lying:col-span-2 lying:grid lying:grid-cols-2 lying:items-start roomy:flex-none">
      <header className="text-center lying:col-start-2 lying:self-end">
        <h1 className="text-4xl/none font-display wrap-break-word">
          {typeset(`Bienvenue, ${player.name} !`)}
        </h1>
        {captain === null && (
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
            variant={captain?.canStart === false ? 'default' : 'outline'}
          />
        </Panel>
        {captain !== null && (
          <StartForm isSticky player={player} captain={captain} onSend={onSend} />
        )}
      </div>
    </div>
  );
}
