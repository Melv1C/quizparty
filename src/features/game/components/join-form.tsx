import { Globe, Tv } from 'lucide-react';
import { useState } from 'react';

import { Panel } from '@/components/panel';
import { StagePage } from '@/components/stage-page';
import { Button } from '@/components/ui/button';
import { MAX_NAME_LENGTH, MAX_PLAYERS } from '@/features/game/lib/limits';
import type { Refusal } from '@/features/game/lib/messages';
import { sharedScreen } from '@/features/game/lib/shared-screen';

import { TextForm } from './text-form';

const REFUSALS: Record<Refusal, string> = {
  'name-empty': 'Écris ton prénom pour rejoindre la partie.',
  'name-taken': 'Ce prénom est déjà pris. Choisis-en un autre.',
  'game-full': `La partie est complète : ${MAX_PLAYERS} joueurs maximum.`,
  'too-many-joins':
    'Trop de joueurs viennent de rejoindre avec ta connexion internet. Réessaie dans quelques minutes.',
};

export function JoinForm({
  hasTv,
  isLikelyRemote,
  refusal,
  onJoin,
}: {
  hasTv: boolean;
  isLikelyRemote: boolean;
  refusal: Refusal | null;
  onJoin: (player: { name: string; isRemote: boolean }) => void;
}) {
  const [isRemote, setIsRemote] = useState(isLikelyRemote);

  const places = [
    { name: `Devant ${sharedScreen({ hasTv })}`, Icon: Tv, isRemote: false },
    { name: 'À distance', Icon: Globe, isRemote: true },
  ];

  return (
    <StagePage picture="cast" className="gap-4">
      <h1 className="text-center text-5xl font-display lying:sr-only">Qui es-tu ?</h1>
      <Panel className="p-5">
        <TextForm
          label="Ton prénom"
          action="Rejoindre la partie"
          autoComplete="given-name"
          maxLength={MAX_NAME_LENGTH}
          error={refusal === null ? undefined : REFUSALS[refusal]}
          onSend={name => {
            onJoin({ name, isRemote });
          }}
        >
          <fieldset className="my-2">
            <legend className="mb-2.5 font-semibold">Où es-tu ?</legend>
            <div className="grid grid-cols-2 gap-2.5">
              {places.map(({ name, Icon, isRemote: isAway }) => (
                <Button
                  key={name}
                  type="button"
                  size="place"
                  variant="option"
                  aria-pressed={isAway === isRemote}
                  onClick={() => {
                    setIsRemote(isAway);
                  }}
                >
                  <Icon aria-hidden className="size-7" />
                  {name}
                </Button>
              ))}
            </div>
          </fieldset>
        </TextForm>
      </Panel>
    </StagePage>
  );
}
