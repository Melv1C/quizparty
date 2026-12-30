import { Link, createFileRoute } from '@tanstack/react-router';
import { Smartphone, Tv, type LucideIcon } from 'lucide-react';

import { StagePage } from '@/components/stage-page';
import { Button } from '@/components/ui/button';
import { CodeForm } from '@/features/game/components/code-form';
import { SITE_NAME } from '@/lib/site';

export const Route = createFileRoute('/')({
  component: HomePage,
});

function HomePage() {
  const navigate = Route.useNavigate();

  return (
    <StagePage picture="lobby" className="gap-4 lg:max-w-6xl lg:gap-5 lg:py-7">
      <h1 className="sr-only">{SITE_NAME}</h1>
      <p className="text-center text-lg/snug font-semibold text-balance lg:text-2xl">
        Le quiz en 3D à jouer entre amis, sur la télé ou à distance.
      </p>
      <div className="grid items-start gap-3 lg:grid-cols-3 lg:gap-5">
        <CodeForm
          onSend={code => {
            void navigate({ to: '/jouer/$code', params: { code }, search: { ecran: 'tele' } });
          }}
        />
        <nav
          aria-label="Nouvelle partie"
          className="grid gap-3 lg:col-span-2 lg:grid-cols-2 lg:gap-5"
        >
          <Button asChild size="path" variant="outline">
            <Link to="/tv">
              <Path Icon={Tv} name="Lancer sur la télé">
                Vos téléphones pour répondre
              </Path>
            </Link>
          </Button>
          <Button asChild size="path" variant="outline">
            <Link to="/creer">
              <Path Icon={Smartphone} name="Jouer sans télé">
                Chacun sur son écran, avec un lien
              </Path>
            </Link>
          </Button>
        </nav>
      </div>
    </StagePage>
  );
}

function Path({ Icon, name, children }: { Icon: LucideIcon; name: string; children: string }) {
  return (
    <>
      <Icon aria-hidden />
      <span>
        <strong className="block text-lg/tight font-bold">{name}</strong>{' '}
        <span className="block font-medium text-balance text-card-foreground/75">{children}</span>
      </span>
    </>
  );
}
