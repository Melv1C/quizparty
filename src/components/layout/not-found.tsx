import { FullPageMessage } from '@/components/full-page-message';
import { HomeButton } from '@/components/home-button';

export function NotFound() {
  return (
    <FullPageMessage title="Page introuvable" actions={<HomeButton />}>
      Mauvaise réponse. Vérifie l’adresse.
    </FullPageMessage>
  );
}
