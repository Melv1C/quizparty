import { useState } from 'react';

import { BallPitEdge } from '@/components/ball-pit-edge';
import { Button } from '@/components/ui/button';
import { MAX_NAME_LENGTH, MAX_PLAYERS } from '@/features/game/lib/limits';
import type { Refusal } from '@/features/game/lib/messages';
import { sharedScreen } from '@/features/game/lib/shared-screen';

import { TextForm } from './text-form';

const REFUSALS: Record<Refusal, string> = {
  'name-empty': 'Écris ton prénom pour rejoindre la partie.',
  'name-taken': 'Ce prénom est déjà pris. Choisis-en un autre.',
  'game-full': `La partie est complète : ${MAX_PLAYERS} joueurs maximum.`,
};

/** Where a new player says who and where they are. */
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
    { name: `Devant ${sharedScreen({ hasTv })}`, isRemote: false },
    { name: 'À distance', isRemote: true },
  ];

  return (
    <div className="relative">
      <main className="mx-auto flex min-h-dvh max-w-sm flex-col justify-center px-6 pt-16 pb-28">
        <h1 className="mb-8 text-center text-4xl font-display">Qui es-tu ?</h1>
        <fieldset className="mb-6">
          <legend className="mb-3 font-semibold">Où es-tu ?</legend>
          <div className="grid grid-cols-2 gap-3">
            {places.map(place => (
              <Button
                key={place.name}
                size="lg"
                variant={place.isRemote === isRemote ? 'default' : 'outline'}
                aria-pressed={place.isRemote === isRemote}
                onClick={() => {
                  setIsRemote(place.isRemote);
                }}
              >
                {place.name}
              </Button>
            ))}
          </div>
        </fieldset>
        <TextForm
          label="Ton prénom"
          action="Rejoindre la partie"
          autoComplete="given-name"
          maxLength={MAX_NAME_LENGTH}
          error={refusal === null ? undefined : REFUSALS[refusal]}
          onSend={name => {
            onJoin({ name, isRemote });
          }}
        />
      </main>
      <BallPitEdge />
    </div>
  );
}
