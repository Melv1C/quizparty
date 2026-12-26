import { Panel } from '@/components/panel';
import { LookPicker } from '@/features/character/components/look-picker';
import { keepPickedLook } from '@/features/character/lib/picked-look';
import { StartForm } from '@/features/game/components/start-form';
import type { ClientMessage } from '@/features/game/lib/messages';
import type { PlayerView } from '@/features/game/lib/screen-view';
import { typeset } from '@/features/game/lib/wording';

import { Invite } from './invite';

const captainHint = ({ canStart }: PlayerView) =>
  canStart
    ? 'C’est toi qui lances la partie, quand tout le monde est là.'
    : 'C’est toi qui lances la partie, dès que vous êtes au moins deux.';

/** What a player does before the game: pick a look, invite the others, and start it when they are the captain. */
export function Lobby({
  player,
  children,
  onSend,
}: {
  player: PlayerView;
  /** What the others wait for, while the captain starts the game */
  children: string;
  onSend: (message: ClientMessage) => void;
}) {
  return (
    <div className="flex flex-col gap-4">
      <header className="text-center">
        <h1 className="text-4xl/none font-display wrap-break-word">
          {typeset(`Bienvenue, ${player.name} !`)}
        </h1>
        <p className="mt-2 font-medium text-balance text-muted-foreground">
          {typeset(player.isCaptain ? captainHint(player) : children)}
        </p>
      </header>
      <LookPicker
        look={player.look}
        takenColours={player.takenColours}
        onPick={change => {
          keepPickedLook(change);

          onSend({ type: 'look', change });
        }}
      />
      <Panel className="flex flex-wrap items-center justify-between gap-2 py-2.5 pr-3 pl-4">
        <p className="text-sm font-semibold">
          Code de la partie{' '}
          <strong className="block text-4xl/none font-display">{player.code}</strong>
        </p>
        <Invite code={player.code} action="Inviter" canShare size="default" />
      </Panel>
      {player.isCaptain && <StartForm isSticky player={player} onSend={onSend} />}
    </div>
  );
}
