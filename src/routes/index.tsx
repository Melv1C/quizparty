import { Link, createFileRoute } from '@tanstack/react-router';
import { useState } from 'react';

import { BallPitEdge } from '@/components/ball-pit-edge';
import { GameTitle } from '@/components/game-title';
import { Button } from '@/components/ui/button';
import { TextForm } from '@/features/game/components/text-form';
import { CODE_LENGTH, isCode } from '@/features/game/lib/code';

export const Route = createFileRoute('/')({
  component: HomePage,
});

function HomePage() {
  const navigate = Route.useNavigate();
  const [error, setError] = useState<string>();

  return (
    <div className="relative">
      <main className="mx-auto flex min-h-dvh max-w-sm flex-col justify-center px-6 pt-16 pb-28 text-center">
        <GameTitle />
        <p className="mt-3 mb-10 font-medium">
          Le quiz en 3D à jouer entre amis, sur la télé ou à distance.
        </p>
        <TextForm
          label="Le code de la partie"
          action="Rejoindre"
          inputMode="numeric"
          maxLength={CODE_LENGTH}
          error={error}
          onSend={code => {
            if (isCode(code)) {
              void navigate({ to: '/jouer/$code', params: { code }, search: { ecran: 'tele' } });
            } else {
              setError(`Le code a ${CODE_LENGTH} chiffres.`);
            }
          }}
        />
        <nav aria-label="Nouvelle partie" className="mt-10 flex flex-col gap-2 border-t-2 pt-8">
          <Button asChild size="lg" variant="secondary">
            <Link to="/creer">Créer une partie</Link>
          </Button>
          <p className="mb-4 text-sm">Pour jouer ici, à distance, sans télé.</p>
          <Button asChild size="lg" variant="outline">
            <Link to="/tv">Afficher une partie</Link>
          </Button>
          <p className="text-sm">
            Pour cet écran relié à la télé : chacun répond sur son téléphone.
          </p>
        </nav>
      </main>
      <BallPitEdge />
    </div>
  );
}
