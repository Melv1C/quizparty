import { Link } from '@tanstack/react-router';

import { Button } from '@/components/ui/button';

export function HomeButton() {
  return (
    <Button asChild variant="outline">
      <Link to="/" reloadDocument>
        Retour à l’accueil
      </Link>
    </Button>
  );
}
