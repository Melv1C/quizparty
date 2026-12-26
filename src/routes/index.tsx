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
    <main className="mx-auto flex min-h-dvh max-w-sm flex-col justify-center px-6 py-16 text-center">
      <GameTitle />
      <p className="mt-3 mb-10 font-medium">Le quiz en 3D à jouer entre amis, sur la télé.</p>
      <TextForm
        label="Le code affiché sur la télé"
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
      <Button asChild variant="link-muted" className="mt-8">
        <Link to="/tv">Lancer une partie sur cet écran</Link>
      </Button>
      <BallPitEdge />
    </main>
  );
}
