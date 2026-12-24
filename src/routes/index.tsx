import { createFileRoute } from '@tanstack/react-router';

import { FullPageMessage } from '@/components/full-page-message';
import { SITE_NAME } from '@/lib/site';

export const Route = createFileRoute('/')({
  component: HomePage,
});

function HomePage() {
  return (
    <FullPageMessage title={SITE_NAME}>
      Le quiz en 3D arrive bientôt sur ta télé. C’est ton dernier mot ?
    </FullPageMessage>
  );
}
