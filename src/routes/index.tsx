import { Link, createFileRoute } from '@tanstack/react-router';
import { Smartphone, Tv, type LucideIcon } from 'lucide-react';
import { useState } from 'react';

import { BallPitEdge } from '@/components/ball-pit-edge';
import { GameTitle } from '@/components/game-title';
import { Panel } from '@/components/panel';
import { Button } from '@/components/ui/button';
import { Crowd } from '@/features/character/components/crowd';
import { TextForm } from '@/features/game/components/text-form';
import { CODE_LENGTH, isCode } from '@/features/game/lib/code';

export const Route = createFileRoute('/')({
  component: HomePage,
});

function HomePage() {
  const navigate = Route.useNavigate();
  const [error, setError] = useState<string>();

  return (
    <div className="relative isolate px-safe">
      <main className="mx-auto flex min-h-dvh max-w-md flex-col justify-center gap-7 px-5 pt-8 pb-44 lg:max-w-4xl lg:gap-10 short:gap-5 short:pt-5 lying:grid lying:max-w-3xl lying:grid-cols-2 lying:gap-5 lying:pt-5">
        <header className="mx-auto w-full max-w-sm text-center lg:max-w-md">
          <div className="mx-auto max-lg:short:max-w-64">
            <GameTitle />
          </div>
          <p className="mt-3 text-lg/snug font-medium text-balance max-lg:short:mt-2 max-lg:short:text-base/snug">
            Le quiz en 3D à jouer entre amis, sur la télé ou à distance.
          </p>
        </header>
        <div className="grid items-center gap-7 lg:grid-cols-2 short:gap-5 lying:contents">
          <Panel className="p-5">
            <TextForm
              label="Le code de la partie"
              action="Rejoindre"
              variant="code"
              placeholder="····"
              inputMode="numeric"
              maxLength={CODE_LENGTH}
              error={error}
              onSend={code => {
                if (isCode(code)) {
                  void navigate({
                    to: '/jouer/$code',
                    params: { code },
                    search: { ecran: 'tele' },
                  });
                } else {
                  setError(`Le code a ${CODE_LENGTH} chiffres.`);
                }
              }}
            />
          </Panel>
          <nav
            aria-label="Nouvelle partie"
            className="flex flex-col gap-4 short:gap-3 lying:col-span-2 lying:grid lying:grid-cols-2"
          >
            <Button asChild size="path" variant="outline">
              <Link to="/tv">
                <Path Icon={Tv} name="Lancer sur la télé">
                  Sur cet écran relié à la télé. Chacun répond sur son téléphone.
                </Path>
              </Link>
            </Button>
            <Button asChild size="path" variant="outline">
              <Link to="/creer">
                <Path Icon={Smartphone} name="Jouer sans télé">
                  Chacun sur son écran, avec un lien.
                </Path>
              </Link>
            </Button>
          </nav>
        </div>
      </main>
      <Crowd />
      <BallPitEdge />
    </div>
  );
}

function Path({ Icon, name, children }: { Icon: LucideIcon; name: string; children: string }) {
  return (
    <>
      <span className="rounded-2xl border-2 bg-sun p-2">
        <Icon aria-hidden />
      </span>
      <span className="flex-1">
        <strong className="block text-lg font-bold">{name}</strong>{' '}
        <span className="block font-medium text-balance text-card-foreground/75">{children}</span>
      </span>
    </>
  );
}
