import { FullPageMessage } from '@/components/full-page-message';
import { HomeButton } from '@/components/home-button';
import { Mascot } from '@/features/character/components/mascot';

export function NotFound() {
  return (
    <FullPageMessage
      title="Page introuvable"
      picture={<Mascot face="sad" />}
      actions={<HomeButton />}
    >
      Mauvaise réponse. Vérifie l’adresse.
    </FullPageMessage>
  );
}
