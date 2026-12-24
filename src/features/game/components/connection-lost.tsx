import { FullPageMessage } from '@/components/full-page-message';
import { Button } from '@/components/ui/button';

export function ConnectionLost() {
  return (
    <FullPageMessage
      title="Connexion perdue"
      actions={
        <Button
          size="lg"
          onClick={() => {
            location.reload();
          }}
        >
          Réessayer
        </Button>
      }
    >
      Vérifie ta connexion, puis réessaie.
    </FullPageMessage>
  );
}
